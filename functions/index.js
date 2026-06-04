const { setGlobalOptions } = require("firebase-functions/v2");
const { onRequest } = require("firebase-functions/v2/https");
const { onSchedule } = require("firebase-functions/v2/scheduler");
const admin = require('firebase-admin');
const cors = require('cors')({ origin: true });

admin.initializeApp();
setGlobalOptions({ maxInstances: 10 });

// ============================================================
// Price IDs — update these to match your Stripe product prices
// ============================================================
// The lifetime VIP price ID is used to detect one-time purchases
// and set isPremiumForever = true instead of a subscription.
const LIFETIME_PRICE_IDS = [
    'price_1TTeedGr9dTblI83dhb9WA8p', // 永久VIP $299
    'price_1TYKk6Gr9dTblI831opkET8U', // Founding Member Lifetime $49.99
    'price_1TdAofGr9dTblI83ndvUPEie'  // Lifetime VIP Summer Sale $99.99
];

// 1. Create Checkout Session Endpoint
exports.createStripeCheckoutSession = onRequest({ secrets: ["STRIPE_SECRET_KEY"], invoker: "public" }, async (req, res) => {
    cors(req, res, async () => {
        try {
            const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
            if (req.method !== 'POST') {
                return res.status(405).send('Method Not Allowed');
            }

            const { uid, priceId } = req.body;
            if (!uid || !priceId) {
                return res.status(400).send('Missing uid or priceId');
            }

            // Detect if this is a lifetime (one-time) purchase
            const isLifetime = LIFETIME_PRICE_IDS.includes(priceId);

            const sessionConfig = {
                line_items: [{ price: priceId, quantity: 1 }],
                mode: isLifetime ? 'payment' : 'subscription',
                success_url: 'https://soya-eagle-online.com/dashboard?session_id={CHECKOUT_SESSION_ID}',
                cancel_url: 'https://soya-eagle-online.com/dashboard',
                client_reference_id: uid,
            };

            // Only add managed_payments for subscription mode
            if (!isLifetime) {
                sessionConfig.managed_payments = { enabled: true };
            }

            const session = await stripe.checkout.sessions.create(sessionConfig);
            res.json({ url: session.url });
        } catch (error) {
            console.error('Error creating checkout session:', error);
            res.status(500).json({ error: error.message });
        }
    });
});

// 2. Stripe Webhook Endpoint to update Firestore
exports.stripeWebhookHandler = onRequest({ 
    secrets: ["STRIPE_SECRET_KEY", "STRIPE_WEBHOOK_SECRET"], 
    invoker: "public",
    serviceAccount: "soya-eagle-online@appspot.gserviceaccount.com"
}, async (req, res) => {
    cors(req, res, async () => {
        try {
            const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
            const sig = req.headers['stripe-signature'];
            const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;
            let event;

            if (!endpointSecret) {
                console.warn('Webhook secret not set. Skipping signature verification.');
                event = req.body;
            } else {
                event = stripe.webhooks.constructEvent(req.rawBody, sig, endpointSecret);
            }

            const db = admin.firestore();

            // ──────────────────────────────────────────────
            // EVENT: checkout.session.completed
            // Fires when a customer completes payment
            // ──────────────────────────────────────────────
            if (event.type === 'checkout.session.completed') {
                const session = event.data.object;
                const uid = session.client_reference_id;
                
                if (uid) {
                    const isLifetimePurchase = session.mode === 'payment';

                    if (isLifetimePurchase) {
                        // ── Lifetime VIP: one-time purchase ──
                        await db.collection('users').doc(uid).set({
                            isPremium: true,
                            isPremiumForever: true,
                            premiumSince: admin.firestore.FieldValue.serverTimestamp(),
                            stripeCustomerId: session.customer || ''
                        }, { merge: true });
                        console.log(`[LIFETIME] User ${uid} upgraded to Forever VIP.`);
                    } else {
                        // ── Subscription (monthly or annual) ──
                        await db.collection('users').doc(uid).set({
                            isPremium: true,
                            stripeCustomerId: session.customer || ''
                        }, { merge: true });

                        if (session.subscription) {
                            await db.collection('customers').doc(uid)
                                .collection('subscriptions').doc(session.subscription).set({
                                    status: 'active',
                                    stripeCustomerId: session.customer || '',
                                    createdAt: admin.firestore.FieldValue.serverTimestamp()
                                }, { merge: true });
                        }
                        console.log(`[SUBSCRIPTION] User ${uid} upgraded to Premium.`);
                    }
                }
            }

            // ──────────────────────────────────────────────
            // EVENT: customer.subscription.deleted
            // Fires when a subscription is cancelled or expires
            // ──────────────────────────────────────────────
            if (event.type === 'customer.subscription.deleted') {
                const subscription = event.data.object;
                const customerId = subscription.customer;

                // Find the user by stripeCustomerId
                const usersSnap = await db.collection('users')
                    .where('stripeCustomerId', '==', customerId).limit(1).get();
                
                if (!usersSnap.empty) {
                    const userDoc = usersSnap.docs[0];
                    const userData = userDoc.data();

                    // Only revoke if NOT a lifetime VIP
                    if (!userData.isPremiumForever) {
                        await userDoc.ref.set({ isPremium: false }, { merge: true });
                        console.log(`[CANCELLED] User ${userDoc.id} subscription ended. Premium revoked.`);
                    } else {
                        console.log(`[CANCELLED] User ${userDoc.id} has lifetime VIP. Premium NOT revoked.`);
                    }

                    // Update the subscription doc status
                    const subsSnap = await db.collection('customers').doc(userDoc.id)
                        .collection('subscriptions').doc(subscription.id).get();
                    if (subsSnap.exists) {
                        await subsSnap.ref.update({ status: 'canceled' });
                    }
                }
            }

            // ──────────────────────────────────────────────
            // EVENT: customer.subscription.updated
            // Fires when a subscription changes (e.g. plan upgrade/downgrade, past_due)
            // ──────────────────────────────────────────────
            if (event.type === 'customer.subscription.updated') {
                const subscription = event.data.object;
                const customerId = subscription.customer;
                const newStatus = subscription.status; // active, past_due, canceled, unpaid, etc.

                const usersSnap = await db.collection('users')
                    .where('stripeCustomerId', '==', customerId).limit(1).get();

                if (!usersSnap.empty) {
                    const userDoc = usersSnap.docs[0];
                    const userData = userDoc.data();

                    // Update subscription doc
                    const subsSnap = await db.collection('customers').doc(userDoc.id)
                        .collection('subscriptions').doc(subscription.id).get();
                    if (subsSnap.exists) {
                        await subsSnap.ref.update({ status: newStatus });
                    }

                    // Revoke premium if status is no longer active/trialing (and not lifetime)
                    if (!userData.isPremiumForever && !['active', 'trialing'].includes(newStatus)) {
                        await userDoc.ref.set({ isPremium: false }, { merge: true });
                        console.log(`[UPDATED] User ${userDoc.id} subscription status: ${newStatus}. Premium revoked.`);
                    }
                }
            }

            // ──────────────────────────────────────────────
            // EVENT: invoice.payment_failed
            // Fires when a subscription payment fails
            // ──────────────────────────────────────────────
            if (event.type === 'invoice.payment_failed') {
                const invoice = event.data.object;
                const customerId = invoice.customer;

                const usersSnap = await db.collection('users')
                    .where('stripeCustomerId', '==', customerId).limit(1).get();

                if (!usersSnap.empty) {
                    const userDoc = usersSnap.docs[0];
                    console.log(`[PAYMENT_FAILED] User ${userDoc.id} payment failed. Stripe will retry automatically.`);
                    // Note: We don't immediately revoke premium here.
                    // Stripe will retry the payment, and if all retries fail,
                    // it will fire customer.subscription.deleted which revokes premium.
                }
            }

            res.json({ received: true });
        } catch (error) {
            console.error('Error processing webhook:', error);
            res.status(500).json({ error: error.message });
        }
    });
});

// ============================================================
// 2.5. Process Referral Code Endpoint
// ============================================================
exports.processReferral = onRequest({ invoker: "public" }, async (req, res) => {
    cors(req, res, async () => {
        try {
            if (req.method !== 'POST') {
                return res.status(405).send('Method Not Allowed');
            }

            const { refereeUid, referrerUid } = req.body;
            if (!refereeUid || !referrerUid) {
                return res.status(400).send('Missing refereeUid or referrerUid');
            }

            if (refereeUid === referrerUid) {
                return res.status(400).send('Cannot refer yourself');
            }

            const db = admin.firestore();
            const refereeRef = db.collection('users').doc(refereeUid);
            const referrerRef = db.collection('users').doc(referrerUid);

            const result = await db.runTransaction(async (transaction) => {
                const refereeSnap = await transaction.get(refereeRef);
                const referrerSnap = await transaction.get(referrerRef);

                if (!refereeSnap.exists) {
                    throw new Error('Referee user does not exist');
                }
                if (!referrerSnap.exists) {
                    throw new Error('Referrer user does not exist');
                }

                const refereeData = refereeSnap.data();
                const referrerData = referrerSnap.data();

                if (refereeData.referredBy) {
                    return { success: false, reason: 'Already referred' };
                }

                // Referee: +50G, isPremium=true, premiumExpiresAt=now + 3 days
                const now = new Date();
                const refereePremiumExpiresAt = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);
                const refereeCoins = (refereeData.coins || 0) + 50;

                // Referrer: +100G, referralCount+1, isPremium=true, premiumExpiresAt=current+7 days or now+7 days
                let referrerPremiumExpiresAt;
                const currentExpires = referrerData.premiumExpiresAt ? referrerData.premiumExpiresAt.toDate() : null;
                if (currentExpires && currentExpires > now) {
                    referrerPremiumExpiresAt = new Date(currentExpires.getTime() + 7 * 24 * 60 * 60 * 1000);
                } else {
                    referrerPremiumExpiresAt = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
                }
                const referrerCoins = (referrerData.coins || 0) + 100;
                const referralCount = (referrerData.referralCount || 0) + 1;

                transaction.update(refereeRef, {
                    referredBy: referrerUid,
                    coins: refereeCoins,
                    isPremium: true,
                    premiumExpiresAt: admin.firestore.Timestamp.fromDate(refereePremiumExpiresAt),
                    referralBonusClaimed: true
                });

                transaction.update(referrerRef, {
                    coins: referrerCoins,
                    referralCount: referralCount,
                    isPremium: true,
                    premiumExpiresAt: admin.firestore.Timestamp.fromDate(referrerPremiumExpiresAt)
                });

                return { success: true };
            });

            if (result.success) {
                console.log(`[REFERRAL] Successfully processed referral: Referee ${refereeUid} referred by Referrer ${referrerUid}`);
                return res.json({ success: true });
            } else {
                return res.status(400).json(result);
            }
        } catch (error) {
            console.error('Error processing referral:', error);
            res.status(500).json({ error: error.message });
        }
    });
});


// ============================================================
// 3. Weekly Leaderboard Reward Distribution (Auto)
// Runs every Monday at 00:00 JST (Sunday 15:00 UTC)
// Distributes 100,000G to top 10 opted-in users
// ============================================================
const REWARD_TIERS = {
    1: 30000, 2: 20000, 3: 15000, 4: 10000, 5: 7000,
    6: 5000, 7: 4000, 8: 3500, 9: 3000, 10: 2500
};

exports.weeklyLeaderboardRewards = onSchedule({
    schedule: "0 15 * * 0",  // Sunday 15:00 UTC = Monday 00:00 JST
    timeZone: "UTC",
    region: "asia-northeast1",
}, async () => {
    const db = admin.firestore();

    try {
        // Query top users who opted in, ordered by totalXp
        const snap = await db.collection("users")
            .where("leaderboardOptIn", "==", true)
            .orderBy("totalXp", "desc")
            .limit(10)
            .get();

        if (snap.empty) {
            console.log("[LEADERBOARD] No opted-in users found. Skipping.");
            return;
        }

        const batch = db.batch();
        const winners = [];
        let rank = 0;

        snap.forEach((docSnap) => {
            rank++;
            const reward = REWARD_TIERS[rank];
            if (!reward) return;

            const userRef = db.collection("users").doc(docSnap.id);
            batch.update(userRef, {
                coins: admin.firestore.FieldValue.increment(reward),
                lastLeaderboardReward: {
                    rank,
                    reward,
                    week: new Date().toISOString().split('T')[0],
                }
            });

            winners.push({
                uid: docSnap.id,
                name: docSnap.data().displayName || 'Unknown',
                xp: docSnap.data().totalXp || 0,
                rank,
                reward,
            });
        });

        await batch.commit();

        // Log results
        console.log(`[LEADERBOARD] Weekly rewards distributed to ${winners.length} users:`);
        winners.forEach(w => {
            console.log(`  #${w.rank} ${w.name} (${w.xp} XP) → +${w.reward}G`);
        });

        // Save distribution history
        await db.collection("leaderboard_history").add({
            distributedAt: admin.firestore.FieldValue.serverTimestamp(),
            week: new Date().toISOString().split('T')[0],
            winners,
            totalDistributed: winners.reduce((sum, w) => sum + w.reward, 0),
        });

    } catch (error) {
        console.error("[LEADERBOARD] Error distributing rewards:", error);
    }
});

// ============================================================
// 4. Send Upgrade Emails to Engaged Free Users (Lazy Require)
// ============================================================
Object.defineProperty(exports, "sendUpgradeEmails", {
    get: () => require('./sendUpgradeEmails').sendUpgradeEmails,
    enumerable: true
});

// ============================================================
// 5. May 2026 Update Newsletter — Send to ALL Users (Lazy Require)
// ============================================================
Object.defineProperty(exports, "sendMayUpdate", {
    get: () => require('./sendMayUpdate').sendMayUpdate,
    enumerable: true
});

// ============================================================
// 6. Eagle PRO Launch Newsletter — Send to ALL Non-PRO Users (Lazy Require)
// ============================================================
Object.defineProperty(exports, "sendProLaunchEmails", {
    get: () => require('./sendProLaunchEmails').sendProLaunchEmails,
    enumerable: true
});

// ============================================================
// 7. Dynamic Sitemap Generator for SEO Pages (Lazy Require)
// ============================================================
Object.defineProperty(exports, "generateSitemap", {
    get: () => require('./sitemapGenerator').generateSitemap,
    enumerable: true
});

// ============================================================
// 8. VIP Sale Email — Send to Active Users (Lazy Require)
// ============================================================
Object.defineProperty(exports, "sendVipSaleEmails", {
    get: () => require('./sendVipSaleEmails').sendVipSaleEmails,
    enumerable: true
});

// ============================================================
// 9. Late May 2026 Update Newsletter — Send to ALL Users (Lazy Require)
// ============================================================
Object.defineProperty(exports, "sendLateMayUpdate", {
    get: () => require('./sendLateMayUpdate').sendLateMayUpdate,
    enumerable: true
});

// ============================================================
// 10. v2.6.2 Update Newsletter — Send to ALL Users (Lazy Require)
// ============================================================
Object.defineProperty(exports, "sendV26Update", {
    get: () => require('./sendV26Update').sendV26Update,
    enumerable: true
});

// ============================================================
// 11. Return Bonus & VIP Promo Newsletter — Send to targeted segments (Lazy Require)
// ============================================================
Object.defineProperty(exports, "sendPromoEmails", {
    get: () => require('./sendPromoEmails').sendPromoEmails,
    enumerable: true
});

// ============================================================
// 12. GCS Proxy for Static Guides (Lazy Require)
// ============================================================
Object.defineProperty(exports, "guideProxy", {
    get: () => require('./guideProxy').guideProxy,
    enumerable: true
});


