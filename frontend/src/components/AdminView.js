import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { db } from '../firebase';
import { collection, getDocs, doc, setDoc, deleteDoc, updateDoc, arrayUnion } from 'firebase/firestore';
import { getDisplayText, cleanInputForEval } from '../utils/textUtils';
import { COURSES } from '../coursesData';
import { ACCESSORIES } from '../constants/shopItems';
import BabyEagle from './BabyEagle';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdminView() {
    const { course, globalAccessoryOffsets, setGlobalAccessoryOffsets, rejectedSynonyms, setRejectedSynonyms, affiliateConfig, setAffiliateConfig } = useContext(AppContext);

    const [pendingUsers, setPendingUsers] = useState([]); 
    const [audioReports, setAudioReports] = useState([]);
    const [adminLearnedList, setAdminLearnedList] = useState([]); 
    const [adminCpmStats, setAdminCpmStats] = useState([]);
    const [adminTab, setAdminTab] = useState('pending');
    const [sortBy, setSortBy] = useState('newest');
    const [adminSearch, setAdminSearch] = useState('');
    const [filterCourse, setFilterCourse] = useState('all');
    const [filterCategory, setFilterCategory] = useState('all');
    const [rejectionReasons, setRejectionReasons] = useState({});

    // Milestone Rewards State
    const [milestoneCourse, setMilestoneCourse] = useState('toeic_reading');
    const [milestoneDays, setMilestoneDays] = useState('');
    const [milestoneMessage, setMilestoneMessage] = useState('');
    const [milestoneTitle, setMilestoneTitle] = useState('');
    const [milestoneLink, setMilestoneLink] = useState('');
    const [milestoneIsActive, setMilestoneIsActive] = useState(true);

    // GUI Editor State
    const [editorPartner, setEditorPartner] = useState('pixel-eagle');
    const [editorAccessory, setEditorAccessory] = useState('hat');
    const [editorX, setEditorX] = useState(0);
    const [editorY, setEditorY] = useState(-24);
    const [editorScale, setEditorScale] = useState(1.0);

    const all_questions = React.useMemo(() => Object.values(COURSES).flatMap(c => c.categories['all'] ? c.categories['all'].pool : []), []);
    
    const { questionMetaMap, courseOptions } = React.useMemo(() => {
        const map = {};
        const cOpts = [];
        Object.entries(COURSES).forEach(([cKey, cVal]) => {
            if (cKey.startsWith('jlpt')) {
                cOpts.push({ value: cKey, label: cVal.name.en });
                Object.entries(cVal.categories).forEach(([catKey, catVal]) => {
                    if (catKey !== 'all' && catKey !== 'mock') {
                        catVal.pool.forEach(q => {
                            map[q.id] = { course: cKey, category: catKey, categoryName: catVal.name.en, courseName: cVal.name.en };
                        });
                    }
                });
            }
        });
        return { questionMetaMap: map, courseOptions: cOpts };
    }, []);

    const getAcceptedAnswers = (q) => {
        if (!q) return [];
        let answers = [];
        if (q.answers) answers.push(...q.answers);
        if (q.english) answers.push(...(Array.isArray(q.english) ? q.english : [q.english]));
        if (q.hiragana) answers.push(...(Array.isArray(q.hiragana) ? q.hiragana : [q.hiragana]));
        if (q.kanji) answers.push(...(Array.isArray(q.kanji) ? q.kanji : [q.kanji]));
        if (q.synonyms) answers.push(...q.synonyms);
        if (q.correctAnswer) answers.push(q.correctAnswer);
        if (q.answer) answers.push(q.answer);
        return [...new Set(answers)];
    };

    useEffect(() => {
        const fetchAdminData = async () => {
            const s = await getDocs(collection(db, "global_learned_answers")); 
            setAdminLearnedList(s.docs.map(d=>({id:d.id,...d.data()}))); 
            
            const c = await getDocs(collection(db, "cpm_stats")); 
            setAdminCpmStats(c.docs.map(d=>({id:d.id,...d.data()})));
            
            const uSnap = await getDocs(collection(db, "users")); 
            setPendingUsers(uSnap.docs.filter(d => d.data().status === 'pending').map(d => ({id:d.id, ...d.data()})));

            const audioSnap = await getDocs(collection(db, "typer_audio_reports"));
            setAudioReports(audioSnap.docs.filter(d => d.data().status === 'pending').map(d => ({id:d.id, ...d.data()})));
        };
        fetchAdminData();
    }, []);

    const updateGlobalAnswer = async (id, updatedAnswers) => {
        await setDoc(doc(db, "global_learned_answers", id), { answers: updatedAnswers, status: 'verified' }, { merge: true });
        setAdminLearnedList(prev => prev.map(item => item.id === id ? { ...item, answers: updatedAnswers } : item));
    };

    useEffect(() => {
        let defaultX = 0; let defaultY = -12; let defaultScale = 1.0;
        const base = {
            'hat': -24, 'crown': -24, 'ninja': -24, 'headphones': -24, 'pomade-hair': -24, 'ribbon': -24,
            'glasses': 6, 'monocle': 6, 'round-glasses': 6, 'mustache': 12,
            'franklin-key': 18, 'kite': 18, 'philosopher-book': 18, 'puzzle-pendant': 18, 'destiny-amulet': 18, 'pocket-watch': 18
        };
        if (base[editorAccessory] !== undefined) defaultY = base[editorAccessory];

        if (globalAccessoryOffsets && globalAccessoryOffsets[editorPartner] && globalAccessoryOffsets[editorPartner][editorAccessory]) {
             const coords = globalAccessoryOffsets[editorPartner][editorAccessory];
             setEditorX(coords.x !== undefined ? coords.x : defaultX);
             setEditorY(coords.y !== undefined ? coords.y : defaultY);
             setEditorScale(coords.scale !== undefined ? coords.scale : defaultScale);
        } else {
             setEditorX(defaultX);
             setEditorY(defaultY);
             setEditorScale(defaultScale);
        }
    }, [editorPartner, editorAccessory, globalAccessoryOffsets]);

    const handleSaveOffset = async () => {
         const path = doc(db, 'global_learned_answers', '_system_accessory_offsets');
         const newOffsets = { ...globalAccessoryOffsets };
         if (!newOffsets[editorPartner]) newOffsets[editorPartner] = {};
         newOffsets[editorPartner][editorAccessory] = { x: editorX, y: editorY, scale: editorScale };
         
         try {
             await setDoc(path, { offsets: newOffsets }, { merge: true });
             setGlobalAccessoryOffsets(newOffsets);
             alert(`Saved offset for ${editorPartner} -> ${editorAccessory} (x:${editorX}, y:${editorY}, scale:${editorScale.toFixed(2)})`);
         } catch (e) {
             alert(`Save failed! Database rules might be blocking the write. ${e.message}`);
         }
    };

    const pendingCount = adminLearnedList.filter(i => !i.id.startsWith('_system_') && (!i.status || i.status === 'pending') && !i.userAppealed).length;
    const flaggedCount = adminLearnedList.filter(i => !i.id.startsWith('_system_') && (!i.status || i.status === 'pending') && i.userAppealed === true).length;

    const filteredLearnedList = adminLearnedList.filter(item => {
        if (item.id.startsWith('_system_')) return false; // Hide config docs
        const itemStatus = item.status || 'pending';
        
        if (adminTab === 'pending' && (itemStatus !== 'pending' || item.userAppealed)) return false;
        if (adminTab === 'flagged' && (itemStatus !== 'pending' || !item.userAppealed)) return false;
        if (['verified', 'rejected', 'all'].includes(adminTab) && adminTab !== 'all' && itemStatus !== adminTab) return false;
        
        const actualId = item.baseQuestionId || item.id;
        const meta = questionMetaMap[actualId] || {};
        if (filterCourse !== 'all' && meta.course !== filterCourse) return false;
        if (filterCategory !== 'all' && meta.category !== filterCategory) return false;

        const getBaseQuestionId = (id) => {
            if (!id) return '';
            let cleanId = id;
            const suffixes = ['_ja-to-en', '_en-to-ja', '_meaning', '_reading'];
            for (const s of suffixes) if (cleanId.endsWith(s)) cleanId = cleanId.replace(s, '');
            for (const s of suffixes) if (cleanId.endsWith(s)) cleanId = cleanId.replace(s, '');
            return cleanId;
        };

        if (adminSearch) {
            const qData = all_questions.find(q => q.id === actualId) || all_questions.find(q => q.id === getBaseQuestionId(actualId));
            const qText = qData ? getDisplayText(qData) : "Unknown Question";
            const searchLower = adminSearch.toLowerCase();
            return item.id.toLowerCase().includes(searchLower) || qText.toLowerCase().includes(searchLower) || item.answers.some(a => a.toLowerCase().includes(searchLower));
        }
        return true;
    }).sort((a, b) => {
        const timeA = a.createdAt?.toMillis ? a.createdAt.toMillis() : (a.createdAt || 0);
        const timeB = b.createdAt?.toMillis ? b.createdAt.toMillis() : (b.createdAt || 0);
        return sortBy === 'newest' ? timeB - timeA : timeA - timeB;
    });

    return (
        <motion.div initial={{opacity:0, scale:0.98}} animate={{opacity:1, scale:1}} style={{ width: '100%', maxWidth: '850px', background: 'var(--card-bg)', padding: 'clamp(15px, 4vw, 55px)', borderRadius: 'clamp(20px, 4vw, 45px)', textAlign: 'left', boxShadow: 'var(--shadow-lg)', margin: '0 auto' }}>
            <h2 style={{ color: 'var(--text-primary)', marginBottom: '20px', fontWeight: '800' }}>👥 Pending Users</h2>
            <div style={{ display: 'grid', gap: '15px', marginBottom: '60px' }}>
                {pendingUsers.length === 0 ? (
                    <p style={{ color: 'var(--text-muted)', fontWeight: 'bold' }}>No pending users.</p>
                ) : (
                    pendingUsers.map(u => (
                        <div key={u.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--input-bg)', padding: '20px 30px', borderRadius: '20px', border: '2px solid var(--card-border)' }}>
                            <div>
                                <p style={{ margin: 0, fontWeight: '800', fontSize: '1.2em', color: 'var(--text-primary)' }}>{u.email}</p>
                                <p style={{ margin: 0, fontSize: '0.85em', color: 'var(--text-muted)', fontWeight: 'bold' }}>UID: {u.id}</p>
                            </div>
                            <button className="btn-base btn-success" onClick={async () => {
                                await setDoc(doc(db, "users", u.id), { status: 'approved' }, { merge: true });
                                setPendingUsers(pendingUsers.filter(pu => pu.id !== u.id));
                            }}>Approve</button>
                        </div>
                    ))
                )}
            </div>
            
            <hr style={{ border: 'none', borderTop: '3px dashed var(--card-border)', margin: '40px 0' }} />

            <h2 style={{ color: 'var(--text-primary)', marginBottom: '20px', fontWeight: '800' }}>🔊 Typer Audio Bug Reports</h2>
            <div style={{ background: 'var(--panel-bg)', padding: '25px', borderRadius: '25px', marginBottom: '30px', border: '2px solid var(--card-border)' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9em', fontWeight: 'bold', marginBottom: '20px' }}>
                    Users have flagged these Typer words as having incorrect pitch accents or readings. 
                    Copy the JSON array and paste it into `scripts/exceptions.json`, then clear the queue.
                </p>
                <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', marginBottom: '20px' }}>
                    <button className="btn-base btn-primary" onClick={() => {
                        const ids = audioReports.map(r => r.wordId);
                        const uniqueIds = [...new Set(ids)];
                        navigator.clipboard.writeText(JSON.stringify(uniqueIds, null, 4));
                        alert('Copied to clipboard!\nPaste this into scripts/exceptions.json');
                    }} style={{ padding: '12px 20px', borderRadius: '15px' }}>📋 Copy Exceptions (JSON)</button>
                    
                    <button className="btn-base btn-outline-danger" onClick={async () => {
                        if (!window.confirm(`Are you sure you want to mark all ${audioReports.length} reports as fixed?`)) return;
                        const updates = audioReports.map(item => updateDoc(doc(db, "typer_audio_reports", item.id), { status: 'fixed' }));
                        await Promise.all(updates);
                        setAudioReports([]);
                        alert('Queue cleared successfully.');
                    }} style={{ padding: '12px 20px', borderRadius: '15px' }}>🗑️ Clear Queue</button>
                </div>

                <div style={{ display: 'grid', gap: '15px' }}>
                    {audioReports.length === 0 ? (
                        <p style={{ color: 'var(--text-muted)', fontWeight: 'bold' }}>No audio reports pending.</p>
                    ) : (
                        audioReports.map(r => (
                            <div key={r.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--input-bg)', padding: '15px 20px', borderRadius: '15px', border: '1px solid var(--card-border)' }}>
                                <div>
                                    <span style={{ background: 'var(--danger)', color: 'white', padding: '4px 8px', borderRadius: '8px', fontSize: '0.85em', fontWeight: '800', marginRight: '10px' }}>{r.level}</span>
                                    <strong style={{ fontSize: '1.2em', color: 'var(--text-primary)' }}>{r.japanese}</strong>
                                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85em', marginLeft: '15px' }}>ID: {r.wordId}</span>
                                </div>
                                <button className="btn-base btn-outline-danger" onClick={async () => {
                                    await updateDoc(doc(db, "typer_audio_reports", r.id), { status: 'fixed' });
                                    setAudioReports(audioReports.filter(a => a.id !== r.id));
                                }} style={{ padding: '8px 15px', fontSize: '0.9em' }}>Dismiss</button>
                            </div>
                        ))
                    )}
                </div>
            </div>

            <hr style={{ border: 'none', borderTop: '3px dashed var(--card-border)', margin: '40px 0' }} />

            <h2 style={{ color: 'var(--text-primary)', marginBottom: '30px', fontWeight: '800' }}>📊 CPM Monetization Stats</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '25px', marginBottom: '60px' }}>
                {adminCpmStats.length === 0 ? (
                    <p style={{ color: 'var(--text-muted)', fontWeight: 'bold' }}>No ad memorization data yet.</p>
                ) : (
                    adminCpmStats.map(ad => (
                        <div key={ad.id} style={{ background: 'var(--input-bg)', padding: '25px', borderRadius: '25px', border: '2px solid var(--card-border)', borderBottom: '6px solid var(--warning)' }}>
                            <p style={{ fontSize: '0.9em', color: 'var(--text-muted)', margin: 0, fontWeight: '800' }}>{ad.sponsor}</p>
                            <p style={{ fontSize: '2.5em', fontWeight: '800', margin: '10px 0', color: 'var(--warning)' }}>{ad.count} <span style={{fontSize:'0.35em', color:'var(--gray)'}}>Mem</span></p>
                            <p style={{ fontSize: '0.7em', color: 'var(--gray)', margin: 0, fontWeight: 'bold' }}>ID: {ad.id}</p>
                        </div>
                    ))
                )}
            </div>

            <hr style={{ border: 'none', borderTop: '3px dashed var(--card-border)', margin: '40px 0' }} />

            <h2 style={{ color: 'var(--danger)', fontWeight: '800' }}>🛡️ AI Moderation Panel</h2>
            
            <div style={{ background: 'var(--panel-bg)', padding: '25px', borderRadius: '25px', marginBottom: '30px', border: '2px solid var(--card-border)' }}>
                <h3 style={{ marginTop: 0, color: 'var(--text-primary)', fontWeight: '800' }}>🔄 Local Codebase Sync</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9em', fontWeight: 'bold', marginBottom: '20px' }}>
                    Generate a JSON map of all verified synonyms to merge into your local project files. Once merged, clear the queue.
                </p>
                
                <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                    <button className="btn-base btn-primary" onClick={() => {
                        const verifiedProps = adminLearnedList.filter(i => i.status === 'verified');
                        if (verifiedProps.length === 0) { alert('No verified synonyms found.'); return; }
                        const map = {};
                        verifiedProps.forEach(v => {
                            const actualId = v.baseQuestionId || v.id;
                            if (v.baseQuestionId) {
                                if (!map[actualId]) map[actualId] = {};
                                const dir = v.direction || 'en-to-ja';
                                if (map[actualId][dir]) {
                                    map[actualId][dir] = [...new Set([...map[actualId][dir], ...v.answers])];
                                } else {
                                    map[actualId][dir] = v.answers;
                                }
                            } else {
                                if (map[actualId]) {
                                    map[actualId] = [...new Set([...map[actualId], ...v.answers])];
                                } else {
                                    map[actualId] = v.answers;
                                }
                            }
                        });
                        const jsonStr = JSON.stringify(map, null, 2);
                        navigator.clipboard.writeText(jsonStr);
                        alert('Copied to clipboard!\nPaste this into synonyms_sync.json and run `node apply_synonyms.js`.');
                    }} style={{ padding: '12px 20px', borderRadius: '15px' }}>📋 Copy Sync Map (JSON)</button>
                    
                    <button className="btn-base btn-outline-danger" onClick={async () => {
                        const verifiedProps = adminLearnedList.filter(i => i.status === 'verified');
                        if (verifiedProps.length === 0) { alert('Queue is already empty.'); return; }
                        if (!window.confirm(`Are you sure you want to permanently delete ${verifiedProps.length} verified items from Firebase? Ensure you have synced them locally first!`)) return;
                        
                        const updates = verifiedProps.map(item => deleteDoc(doc(db, "global_learned_answers", item.id)));
                        await Promise.all(updates);
                        setAdminLearnedList(adminLearnedList.filter(l => l.status !== 'verified'));
                        alert('Queue cleared successfully.');
                    }} style={{ padding: '12px 20px', borderRadius: '15px' }}>🗑️ Clear Verified Queue</button>
                    
                    <button className="btn-base btn-outline-danger" onClick={async () => {
                        const enToJaEnglish = adminLearnedList.filter(i => 
                            i.status === 'verified' && 
                            i.baseQuestionId && 
                            i.baseQuestionId.startsWith('eng_') && 
                            i.direction === 'en-to-ja' && 
                            i.id.includes('_en-to-ja')
                        );
                        if (enToJaEnglish.length === 0) { alert('No en-to-ja items need migration! ✓'); return; }
                        if (!window.confirm(`Found ${enToJaEnglish.length} legacy items. Migrate them to 'ja-to-en'?`)) return;
                        
                        try {
                            const updates = enToJaEnglish.map(async (item) => {
                                const newId = item.id.replace('_en-to-ja', '') + '_ja-to-en';
                                await setDoc(doc(db, "global_learned_answers", newId), { ...item, direction: 'ja-to-en' });
                                await deleteDoc(doc(db, "global_learned_answers", item.id));
                            });
                            await Promise.all(updates);
                            alert('Migration successful! Please reload the page to see changes.');
                        } catch (e) {
                            alert('Error during migration: ' + e.message);
                        }
                    }} style={{ padding: '12px 20px', borderRadius: '15px', borderColor: 'orange', color: 'orange' }}>🪲 Fix Legacy Direction Bug</button>
                </div>
            </div>
            
            <hr style={{ border: 'none', borderTop: '3px dashed var(--card-border)', margin: '40px 0' }} />

            <h2 style={{ color: 'var(--text-primary)', marginBottom: '30px', fontWeight: '800' }}>🎨 Accessory Pixel Editor</h2>
            <div style={{ background: 'var(--panel-bg)', padding: '25px', borderRadius: '25px', marginBottom: '30px', border: '2px solid var(--card-border)', display: 'flex', gap: '30px', alignItems: 'center', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', flex: 1, minWidth: '250px' }}>
                     <label style={{ fontWeight: 'bold', color: 'var(--text-secondary)' }}>Companion Class</label>
                     <select className="input-3d" value={editorPartner} onChange={e => setEditorPartner(e.target.value)} style={{ padding: '10px', borderRadius: '12px', fontSize: '1.05em', fontWeight: 'bold' }}>
                         {['pixel-eagle', 'pixel-egg', 'pixel-chick', 'pixel-owl', 'pixel-phoenix'].map(c => <option key={c} value={c}>{c}</option>)}
                     </select>
                     
                     <label style={{ fontWeight: 'bold', color: 'var(--text-secondary)', marginTop: '5px' }}>Equip Accessory</label>
                     <select className="input-3d" value={editorAccessory} onChange={e => setEditorAccessory(e.target.value)} style={{ padding: '10px', borderRadius: '12px', fontSize: '1.05em', fontWeight: 'bold' }}>
                         {ACCESSORIES.filter(a => ['head', 'eyes', 'face', 'body'].includes(a.category)).map(a => (
                             <option key={a.id} value={a.id}>{a.emoji} {a.name} ({a.id})</option>
                         ))}
                     </select>

                     <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', marginTop: '10px' }}>
                         <div style={{ background: 'var(--input-bg)', padding: '10px 5px', borderRadius: '12px', textAlign: 'center', border: '2px solid var(--card-border)' }}>
                             <div style={{ fontSize: '0.85em', color: 'var(--text-muted)', fontWeight: 'bold' }}>X Offset</div>
                             <div style={{ fontSize: '1.4em', fontWeight: '900', color: 'var(--text-primary)' }}>{editorX}px</div>
                         </div>
                         <div style={{ background: 'var(--input-bg)', padding: '10px 5px', borderRadius: '12px', textAlign: 'center', border: '2px solid var(--card-border)' }}>
                             <div style={{ fontSize: '0.85em', color: 'var(--text-muted)', fontWeight: 'bold' }}>Y Offset</div>
                             <div style={{ fontSize: '1.4em', fontWeight: '900', color: 'var(--text-primary)' }}>{editorY}px</div>
                         </div>
                         <div style={{ background: 'var(--input-bg)', padding: '10px 5px', borderRadius: '12px', textAlign: 'center', border: '2px solid var(--card-border)' }}>
                             <div style={{ fontSize: '0.85em', color: 'var(--text-muted)', fontWeight: 'bold' }}>Scale</div>
                             <div style={{ fontSize: '1.4em', fontWeight: '900', color: 'var(--text-primary)' }}>{editorScale.toFixed(2)}x</div>
                         </div>
                     </div>
                     <button className="btn-base btn-primary" onClick={handleSaveOffset} style={{ marginTop: '10px', padding: '15px', fontSize: '1.1em', width: '100%' }}>💾 Save to Database</button>
                     <p style={{ margin: 0, fontSize: '0.8em', color: 'var(--text-muted)' }}>* Saves globally. Refreshestantly apply for all active users.</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '25px', flex: 1, minWidth: '250px', background: 'var(--card-bg)', padding: '30px', borderRadius: '25px', boxShadow: 'var(--shadow-inner)' }}>
                     <div style={{ position: 'relative', width: '220px', height: '220px', display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'var(--bg-color)', borderRadius: '20px', border: '3px solid var(--card-border)', overflow: 'visible' }}>
                          <BabyEagle 
                               partnerClass={editorPartner} 
                               equippedAccessories={{ [ACCESSORIES.find(a => a.id === editorAccessory)?.category || 'head']: editorAccessory }} 
                               size="large" 
                               overrideOffsets={{ [editorPartner]: { [editorAccessory]: { x: Number(editorX), y: Number(editorY), scale: Number(editorScale) } } }}
                          />
                     </div>
                     
                     <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 45px)', gridTemplateRows: 'repeat(3, 45px)', gap: '6px', position: 'relative', zIndex: 50 }}>
                          <div />
                          <button className="btn-base" onClick={(e) => { e.preventDefault(); setEditorY(y => Number(y) - 1); }} style={{ padding: 0, borderRadius: '12px', background: 'var(--input-bg)', fontSize: '1.4em', fontWeight: '900', cursor: 'pointer' }}>▲</button>
                          <div />
                          <div />
                          <button className="btn-base" onClick={(e) => { e.preventDefault(); setEditorScale(s => Number((Number(s) + 0.1).toFixed(2))); }} style={{ padding: 0, borderRadius: '12px', background: 'var(--input-bg)', fontSize: '1.4em', fontWeight: '900', cursor: 'pointer' }}>+</button>
                          
                          <button className="btn-base" onClick={(e) => { e.preventDefault(); setEditorX(x => Number(x) - 1); }} style={{ padding: 0, borderRadius: '12px', background: 'var(--input-bg)', fontSize: '1.4em', fontWeight: '900', cursor: 'pointer' }}>◀</button>
                          <button className="btn-base" title="Reset" onClick={(e) => { e.preventDefault(); setEditorX(0); setEditorY(0); setEditorScale(1.0); }} style={{ padding: 0, borderRadius: '12px', background: 'var(--danger)', color: 'white', fontSize: '0.7em', fontWeight:'900', cursor: 'pointer' }}>RST</button>
                          <button className="btn-base" onClick={(e) => { e.preventDefault(); setEditorX(x => Number(x) + 1); }} style={{ padding: 0, borderRadius: '12px', background: 'var(--input-bg)', fontSize: '1.4em', fontWeight: '900', cursor: 'pointer' }}>▶</button>
                          <div />
                          <div style={{fontSize: '0.70em', fontWeight:'bold', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-muted)'}}>Size</div>
                          
                          <div />
                          <button className="btn-base" onClick={(e) => { e.preventDefault(); setEditorY(y => Number(y) + 1); }} style={{ padding: 0, borderRadius: '12px', background: 'var(--input-bg)', fontSize: '1.4em', fontWeight: '900', cursor: 'pointer' }}>▼</button>
                          <div />
                          <div />
                          <button className="btn-base" onClick={(e) => { e.preventDefault(); setEditorScale(s => Math.max(0.1, Number((Number(s) - 0.1).toFixed(2)))); }} style={{ padding: 0, borderRadius: '12px', background: 'var(--input-bg)', fontSize: '1.4em', fontWeight: '900', cursor: 'pointer' }}>-</button>
                     </div>
                </div>
            </div>
            
            <hr style={{ border: 'none', borderTop: '3px dashed var(--card-border)', margin: '40px 0' }} />
             <h2 style={{ color: 'var(--text-primary)', marginBottom: '30px', fontWeight: '800' }}>💰 Affiliate Config</h2>
             <div style={{ background: 'var(--panel-bg)', padding: '25px', borderRadius: '25px', marginBottom: '30px', border: '2px solid var(--card-border)' }}>
                 {affiliateConfig ? (
                     <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                         <label style={{ fontWeight: 'bold', color: 'var(--text-secondary)' }}>Disclaimer Text (Legal)</label>
                         <textarea className="input-3d" value={affiliateConfig.disclaimerText || ''} onChange={e => setAffiliateConfig({...affiliateConfig, disclaimerText: e.target.value})} style={{ padding: '10px 15px', borderRadius: '12px', fontSize: '1em', minHeight: '60px' }} />

                         {['default', 'toeic_500', 'toeic_700', 'toeic_900'].map(level => (
                             <div key={level} style={{ background: 'var(--card-bg)', padding: '15px', borderRadius: '15px', marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px', border: '1px solid var(--card-border)' }}>
                                 <h4 style={{ margin: 0, color: 'var(--text-primary)' }}>Book [{level}]</h4>
                                 <div style={{ display: 'flex', gap: '10px' }}>
                                     <div style={{ flex: 1 }}>
                                         <label style={{ fontSize: '0.8em', fontWeight: 'bold', color: 'var(--text-muted)' }}>ASIN Name/Title</label>
                                         <input className="input-3d" type="text" value={affiliateConfig.books?.[level]?.title || ''} onChange={e => setAffiliateConfig({...affiliateConfig, books: {...affiliateConfig.books, [level]: {...affiliateConfig.books[level], title: e.target.value}}})} style={{ padding: '8px', borderRadius: '8px', width: '100%' }} />
                                     </div>
                                     <div style={{ flex: 1 }}>
                                         <label style={{ fontSize: '0.8em', fontWeight: 'bold', color: 'var(--text-muted)' }}>Amazon URL (Short Link)</label>
                                         <input className="input-3d" type="text" value={affiliateConfig.books?.[level]?.url || ''} onChange={e => setAffiliateConfig({...affiliateConfig, books: {...affiliateConfig.books, [level]: {...affiliateConfig.books[level], url: e.target.value}}})} style={{ padding: '8px', borderRadius: '8px', width: '100%' }} />
                                     </div>
                                 </div>
                                 <label style={{ fontSize: '0.8em', fontWeight: 'bold', color: 'var(--text-muted)' }}>Mascot Recommendation Message</label>
                                 <textarea className="input-3d" value={affiliateConfig.books?.[level]?.message || ''} onChange={e => setAffiliateConfig({...affiliateConfig, books: {...affiliateConfig.books, [level]: {...affiliateConfig.books[level], message: e.target.value}}})} style={{ padding: '8px', borderRadius: '8px', width: '100%', minHeight: '40px' }} />
                             </div>
                         ))}
                         
                         <button className="btn-base btn-primary" onClick={async () => {
                             try {
                                 await setDoc(doc(db, "global_learned_answers", "_system_affiliate_config"), affiliateConfig, { merge: true });
                                 alert("Affiliate settings saved globally! All clients will receive the new links instantly.");
                             } catch (e) { alert("Failed to save: " + e.message); }
                         }} style={{ padding: '15px', fontSize: '1.1em', marginTop: '15px' }}>💾 Deploy Affiliate Settings</button>
                     </div>
                 ) : <p>Loading affiliate config...</p>}
             </div>

             <hr style={{ border: 'none', borderTop: '3px dashed var(--card-border)', margin: '40px 0' }} />
             
             <h2 style={{ color: 'var(--text-primary)', marginBottom: '30px', fontWeight: '800' }}>🎓 Course Milestone Rewards</h2>
             <div style={{ background: 'var(--panel-bg)', padding: '25px', borderRadius: '25px', marginBottom: '30px', border: '2px solid var(--card-border)' }}>
                 <p style={{ color: 'var(--text-muted)', fontSize: '0.9em', fontWeight: 'bold', marginBottom: '20px' }}>
                     Override the default affiliate recommendations when a user reaches a specific Total Study Day milestone in their current course. (e.g., recommend a specific N5 textbook on day 30 of learning JLPT N5).
                 </p>
                 <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '15px' }}>
                     <div>
                         <label style={{ fontSize: '0.8em', fontWeight: 'bold', color: 'var(--text-muted)' }}>Target Course</label>
                         <select className="input-3d" value={milestoneCourse} onChange={e => setMilestoneCourse(e.target.value)} style={{ padding: '10px 15px', borderRadius: '12px', fontSize: '1em', width: '100%', fontWeight: 'bold' }}>
                            <option value="toeic_reading">TOEIC Reading</option>
                            <option value="jlpt_n5">JLPT N5</option>
                            <option value="jlpt_n4">JLPT N4</option>
                            <option value="jlpt_n3">JLPT N3</option>
                            <option value="speaking">Speaking</option>
                            <option value="roleplay">Roleplay</option>
                         </select>
                     </div>
                     <div>
                         <label style={{ fontSize: '0.8em', fontWeight: 'bold', color: 'var(--text-muted)' }}>Milestone Days</label>
                         <input className="input-3d" type="number" placeholder="e.g. 30" value={milestoneDays} onChange={e => setMilestoneDays(e.target.value)} style={{ padding: '10px 15px', borderRadius: '12px', fontSize: '1em', width: '100%' }} />
                     </div>
                 </div>

                 <div style={{ marginTop: '15px' }}>
                     <label style={{ fontSize: '0.8em', fontWeight: 'bold', color: 'var(--text-muted)' }}>Product Title (Books/Items)</label>
                     <input className="input-3d" type="text" placeholder="e.g. 究極の英単語 Vol.1" value={milestoneTitle} onChange={e => setMilestoneTitle(e.target.value)} style={{ padding: '10px 15px', borderRadius: '12px', fontSize: '1em', width: '100%' }} />
                 </div>

                 <div style={{ marginTop: '15px' }}>
                     <label style={{ fontSize: '0.8em', fontWeight: 'bold', color: 'var(--text-muted)' }}>Custom Message (use {'{days}'} for dynamic number)</label>
                     <textarea className="input-3d" placeholder="e.g. 🐶 累計{days}日突破おめでとう！基礎は完璧だから、そろそろこの本で本番の腕試しをしよう！" value={milestoneMessage} onChange={e => setMilestoneMessage(e.target.value)} style={{ padding: '10px 15px', borderRadius: '12px', fontSize: '1em', width: '100%', minHeight: '60px' }} />
                 </div>

                 <div style={{ marginTop: '15px' }}>
                     <label style={{ fontSize: '0.8em', fontWeight: 'bold', color: 'var(--text-muted)' }}>Amazon Affiliate Link</label>
                     <input className="input-3d" type="text" placeholder="https://amzn.to/..." value={milestoneLink} onChange={e => setMilestoneLink(e.target.value)} style={{ padding: '10px 15px', borderRadius: '12px', fontSize: '1em', width: '100%' }} />
                 </div>

                 <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                     <input type="checkbox" id="msActive" checked={milestoneIsActive} onChange={e => setMilestoneIsActive(e.target.checked)} style={{ transform: 'scale(1.5)', cursor: 'pointer' }} />
                     <label htmlFor="msActive" style={{ fontWeight: 'bold', color: 'var(--text-primary)', cursor: 'pointer' }}>Enable this milestone override</label>
                 </div>

                 <button className="btn-base btn-success" onClick={async () => {
                     if (!milestoneCourse || !milestoneDays || !milestoneMessage || !milestoneTitle || !milestoneLink) {
                         alert('Please fill out all milestone fields.');
                         return;
                     }
                     const daysStr = parseInt(milestoneDays, 10).toString();
                     try {
                         const masterRef = doc(db, "global_learned_answers", "_system_affiliate_config");
                         const updatePath = `milestones.${milestoneCourse}.${daysStr}`;
                         
                         const newData = {
                             message: milestoneMessage,
                             title: milestoneTitle,
                             url: milestoneLink,
                             isActive: milestoneIsActive
                         };
                         
                         await updateDoc(masterRef, {
                             [updatePath]: newData
                         });
                         
                         setAffiliateConfig(prev => {
                             const newConfig = { ...prev };
                             if (!newConfig.milestones) newConfig.milestones = {};
                             if (!newConfig.milestones[milestoneCourse]) newConfig.milestones[milestoneCourse] = {};
                             newConfig.milestones[milestoneCourse][daysStr] = newData;
                             return newConfig;
                         });

                         alert(`Milestone saved successfully for ${milestoneCourse} at ${daysStr} days!`);
                         setMilestoneDays(''); setMilestoneTitle(''); setMilestoneMessage(''); setMilestoneLink('');
                     } catch (e) {
                         alert('Error saving milestone (make sure the _system_affiliate_config document already exists!): ' + e.message);
                     }
                 }} style={{ padding: '15px', fontSize: '1.1em', marginTop: '25px', width: '100%' }}>➕ Add / Update Milestone</button>
                 
                 {affiliateConfig?.milestones && Object.keys(affiliateConfig.milestones).length > 0 && (
                     <div style={{ marginTop: '30px' }}>
                         <h4 style={{ color: 'var(--text-secondary)' }}>Current Active Milestones</h4>
                         <div style={{ display: 'grid', gap: '15px' }}>
                             {Object.entries(affiliateConfig.milestones).map(([cName, daysObj]) => (
                                 Object.entries(daysObj).map(([dNum, mData]) => (
                                     <div key={`${cName}-${dNum}`} style={{ background: 'var(--card-bg)', padding: '15px', borderRadius: '15px', border: '1px solid var(--card-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                         <div>
                                             <span style={{ background: 'var(--warning)', color: 'white', padding: '4px 8px', borderRadius: '8px', fontSize: '0.8em', fontWeight: 'bold', marginRight: '10px' }}>{cName}</span>
                                             <span style={{ fontWeight: '900', color: 'var(--text-primary)', marginRight: '10px' }}>Day {dNum}</span>
                                             <span style={{ color: mData.isActive ? 'var(--success)' : 'var(--danger)', fontWeight: 'bold', fontSize: '0.85em' }}>{mData.isActive ? 'ACTIVE' : 'INACTIVE'}</span>
                                             <div style={{ fontSize: '0.9em', color: 'var(--text-muted)', marginTop: '5px', fontWeight: 'bold' }}>{mData.title}</div>
                                         </div>
                                         <button className="btn-base btn-outline" onClick={() => {
                                             setMilestoneCourse(cName);
                                             setMilestoneDays(dNum);
                                             setMilestoneTitle(mData.title);
                                             setMilestoneMessage(mData.message);
                                             setMilestoneLink(mData.url);
                                             setMilestoneIsActive(mData.isActive);
                                             window.scrollTo({ top: 300, behavior: 'smooth' });
                                         }} style={{ padding: '8px 15px', fontSize: '0.9em' }}>Edit</button>
                                     </div>
                                 ))
                             ))}
                         </div>
                     </div>
                 )}
             </div>

             <hr style={{ border: 'none', borderTop: '3px dashed var(--card-border)', margin: '40px 0' }} />
            <h2 style={{ color: 'var(--text-primary)', marginBottom: '20px', fontWeight: '800' }}>📝 Community QA Submissions</h2>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', flexWrap: 'wrap', gap: '15px', marginTop: '20px' }}>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <button className={`btn-base ${adminTab === 'pending' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setAdminTab('pending')} style={{ padding: '8px 15px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        Pending {pendingCount > 0 && <span style={{ background: 'var(--text-muted)', color: 'white', padding: '2px 8px', borderRadius: '10px', fontSize: '0.8em', fontWeight: 'bold' }}>{pendingCount}</span>}
                    </button>
                    <button className={`btn-base ${adminTab === 'flagged' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setAdminTab('flagged')} style={{ padding: '8px 15px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        Flagged {flaggedCount > 0 && <span style={{ background: 'var(--warning)', color: 'white', padding: '2px 8px', borderRadius: '10px', fontSize: '0.8em', fontWeight: 'bold' }}>{flaggedCount}</span>}
                    </button>

                    {['verified', 'rejected', 'all'].map(tab => (
                        <button key={tab} className={`btn-base ${adminTab === tab ? 'btn-danger' : 'btn-outline'}`} onClick={() => setAdminTab(tab)} style={{ padding: '8px 15px', borderRadius: '12px' }}>
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    ))}
                </div>
                
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <select className="input-3d" value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ padding: '10px 15px', borderRadius: '15px', fontWeight: 'bold' }}>
                        <option value="newest">Newest First</option>
                        <option value="oldest">Oldest First</option>
                    </select>
                    
                    <select className="input-3d" value={filterCourse} onChange={e => { setFilterCourse(e.target.value); setFilterCategory('all'); }} style={{ padding: '10px 15px', borderRadius: '15px', fontWeight: 'bold' }}>
                        <option value="all">All Courses</option>
                        {courseOptions.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                    </select>
                    
                    {filterCourse !== 'all' && (
                        <select className="input-3d" value={filterCategory} onChange={e => setFilterCategory(e.target.value)} style={{ padding: '10px 15px', borderRadius: '15px', fontWeight: 'bold' }}>
                            <option value="all">All Categories</option>
                            {Object.entries(COURSES[filterCourse].categories).filter(([k]) => k !== 'all' && k !== 'mock').map(([k, v]) => (
                                <option key={k} value={k}>{v.name.en}</option>
                            ))}
                        </select>
                    )}
                </div>

                <input 
                    className="input-3d"
                    type="text" 
                    placeholder="Search words or ID..." 
                    value={adminSearch} 
                    onChange={e => setAdminSearch(e.target.value)}
                    style={{ padding: '12px 20px', borderRadius: '18px', minWidth: '250px' }}
                />
            </div>

            {adminTab === 'pending' && filteredLearnedList.length > 0 && (
                <button className="btn-base btn-success" onClick={async () => {
                    const updates = filteredLearnedList.map(item => setDoc(doc(db, "global_learned_answers", item.id), { status: 'verified' }, { merge: true }));
                    await Promise.all(updates);
                    setAdminLearnedList(adminLearnedList.map(l => filteredLearnedList.find(f => f.id === l.id) ? {...l, status: 'verified'} : l));
                }} style={{ marginBottom: '25px', width: '100%', padding: '18px', fontSize: '1.1em' }}>
                    ⚡ Bulk Approve All Pending ({filteredLearnedList.length})
                </button>
            )}

            <div style={{ display: 'grid', gap: '25px' }}>
              {filteredLearnedList.length === 0 && (
                  <div style={{ padding: '40px', textAlign: 'center', background: 'var(--input-bg)', borderRadius: '20px', border: '2px dashed var(--card-border)' }}>
                      {adminTab === 'pending' ? <h3 style={{color: 'var(--text-muted)', margin: 0}}>🎉 All caught up on community submissions!</h3> :
                       adminTab === 'flagged' ? <h3 style={{color: 'var(--text-muted)', margin: 0}}>✨ No user appeals at the moment. Great!</h3> :
                       <h3 style={{color: 'var(--text-muted)', margin: 0}}>No items found.</h3>}
                  </div>
              )}
              
              <AnimatePresence>
              {filteredLearnedList.map(item => {
                const actualId = item.baseQuestionId || item.id;
                
                const getBaseQuestionIdInner = (id) => {
                    if (!id) return '';
                    let cleanId = id;
                    const suffixes = ['_ja-to-en', '_en-to-ja', '_meaning', '_reading'];
                    for (const s of suffixes) if (cleanId.endsWith(s)) cleanId = cleanId.replace(s, '');
                    for (const s of suffixes) if (cleanId.endsWith(s)) cleanId = cleanId.replace(s, '');
                    return cleanId;
                };
                
                const qData = all_questions.find(q => q.id === actualId) || all_questions.find(q => q.id === getBaseQuestionIdInner(actualId));
                const qText = qData ? getDisplayText(qData) : "Unknown Question";
                const isVerified = item.status === 'verified';
                const isRejected = item.status === 'rejected';
                
                const baseIdForMeta = getBaseQuestionIdInner(actualId);
                const meta = questionMetaMap[actualId] || questionMetaMap[baseIdForMeta];
                
                let bgColor = 'rgba(241, 196, 15, 0.05)';
                let borderColor = 'var(--warning)';
                if (isVerified) { bgColor = 'rgba(46, 204, 113, 0.05)'; borderColor = 'var(--success)'; }
                if (isRejected) { bgColor = 'rgba(231, 76, 60, 0.05)'; borderColor = 'var(--danger)'; }

                return (
                  <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0}} key={item.id} style={{ padding: '30px', background: bgColor, borderRadius: '25px', border: `3px solid ${borderColor}`, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', transition: 'all 0.3s' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                        <span style={{ background: 'var(--text-primary)', color: 'var(--card-bg)', padding: '6px 12px', borderRadius: '10px', fontSize: '0.85em', fontWeight: '800' }}>{item.id}</span>
                        {item.direction === 'ja-to-en' && <span style={{ background: '#3498db', color: 'white', padding: '4px 8px', borderRadius: '6px', fontSize: '0.85em', fontWeight: '800' }}>[🇺🇸 EN Trans]</span>}
                        {item.direction === 'en-to-ja' && <span style={{ background: '#e74c3c', color: 'white', padding: '4px 8px', borderRadius: '6px', fontSize: '0.85em', fontWeight: '800' }}>[🇯🇵 JA Trans]</span>}
                        {meta && <span style={{ background: 'var(--panel-bg)', color: 'var(--text-secondary)', border: '1px solid var(--card-border)', padding: '6px 10px', borderRadius: '10px', fontSize: '0.8em', fontWeight: '800' }}>{meta.courseName.split(' ')[2]} - {meta.categoryName}</span>}
                        <strong style={{ fontSize: '1.4em', color: 'var(--text-primary)', fontWeight: '800' }}>{qText}</strong>
                        {isVerified && <span style={{ color: 'var(--success)', fontSize: '0.9em', fontWeight: '800', background: 'rgba(46, 204, 113, 0.1)', padding: '4px 10px', borderRadius: '8px' }}>✓ Verified</span>}
                        {isRejected && <span style={{ color: 'var(--danger)', fontSize: '0.9em', fontWeight: '800', background: 'rgba(231, 76, 60, 0.1)', padding: '4px 10px', borderRadius: '8px' }}>✕ Rejected</span>}
                      </div>

                      <div style={{ marginBottom: '20px' }}>
                        {item.userAppealed ? (
                            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '15px', background: 'var(--panel-bg)', padding: '15px', borderRadius: '15px', border: `2px solid var(--card-border)` }}>
                                <div>
                                    <span style={{ fontSize: '0.85em', color: 'var(--text-muted)', fontWeight: '800', display: 'block', marginBottom: '5px' }}>🚩 User's Answer:</span>
                                    <div style={{ fontWeight: '800', fontSize: '1.2em', color: 'var(--danger)', wordBreak: 'break-all' }}>{item.answers[0]}</div>
                                </div>
                                <div>
                                    <span style={{ fontSize: '0.85em', color: 'var(--text-muted)', fontWeight: '800', display: 'block', marginBottom: '5px' }}>✅ Expected Answer:</span>
                                    <div style={{ fontWeight: '800', fontSize: '1.1em', color: 'var(--success)', wordBreak: 'break-all' }}>{qData ? getAcceptedAnswers(qData)[0] : 'Unknown Question'}</div>
                                </div>
                            </div>
                        ) : (
                            <>
                                <span style={{ fontSize: '0.9em', color: 'var(--text-muted)', fontWeight: '800', display: 'block', marginBottom: '5px' }}>Currently Accepted Answers:</span>
                                <div style={{ padding: '10px 15px', background: 'var(--input-bg)', borderRadius: '12px', border: '1px solid var(--card-border)', fontSize: '1em', color: 'var(--text-secondary)', fontWeight: '700' }}>
                                    {getAcceptedAnswers(qData).length > 0 ? getAcceptedAnswers(qData).join('  /  ') : 'None'}
                                </div>
                            </>
                        )}
                        
                        <textarea 
                            placeholder={"👨‍🏫 却下理由 (ブラックリストに追加する場合のみ入力)\n※改行可能。\n※ **太字** のようにアスタリスク2つで囲むと強調（赤太字）できます。"}
                            value={rejectionReasons[item.id] || ''}
                            onChange={(e) => setRejectionReasons(prev => ({...prev, [item.id]: e.target.value}))}
                            style={{ marginTop: '15px', width: '100%', minHeight: '80px', padding: '10px 15px', borderRadius: '12px', border: '2px solid var(--warning)', background: '#FFFDF0', color: '#B8860B', fontSize: '0.95em', fontWeight: 'bold', fontFamily: 'inherit', resize: 'vertical' }}
                        />
                      </div>

                      <div style={{ marginBottom: '15px' }}>
                        <span style={{ fontSize: '0.9em', color: 'var(--success)', fontWeight: '800', display: 'block', marginBottom: '10px' }}>
                            {item.userAppealed ? '✅ Add to Accepted Synonyms:' : '✨ New AI Accepted Synonyms:'}
                        </span>
                        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                          {item.answers.map((ans, index) => (
                            <div key={index} style={{ display: 'flex', alignItems: 'center', background: 'var(--card-bg)', border: '2px solid var(--card-border)', borderRadius: '12px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
                              <input 
                                defaultValue={ans}
                                onBlur={(e) => {
                                  const val = e.target.value.trim();
                                  if (!val || val === ans) return;
                                  const newAns = [...item.answers];
                                  newAns[index] = val;
                                  updateGlobalAnswer(item.id, newAns);
                                }}
                                style={{ padding: '12px 15px', border: 'none', outline: 'none', width: '130px', fontSize: '1.05em', color: 'var(--text-primary)', fontWeight: '800', background:'transparent' }}
                              />
                              <button onClick={() => {
                                const newAns = item.answers.filter((_, i) => i !== index);
                                if(newAns.length === 0) {
                                  deleteDoc(doc(db, "global_learned_answers", item.id));
                                  setAdminLearnedList(adminLearnedList.filter(l=>l.id!==item.id));
                                } else {
                                  updateGlobalAnswer(item.id, newAns);
                                }
                              }} style={{ background: 'rgba(231, 76, 60, 0.1)', color: 'var(--danger)', border: 'none', borderLeft: '2px solid var(--card-border)', padding: '14px 18px', cursor: 'pointer', fontWeight: '800', fontSize: '1.1em' }}>✕</button>
                            </div>
                          ))}
                        </div>
                      </div>

                      {item.aiReason && (
                          <div style={{ marginTop: '20px', background: 'var(--card-bg)', padding: '15px 20px', borderRadius: '15px', borderLeft: '6px solid var(--primary)', fontSize: '0.95em', color: 'var(--text-secondary)', boxShadow: 'var(--shadow-sm)', fontWeight: '700', lineHeight: '1.6' }}>
                              <strong style={{color:'var(--text-primary)'}}>🧠 AI Reason:</strong> {item.aiReason}
                          </div>
                      )}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginLeft: '25px' }}>
                      {!isVerified && (
                        <button className="btn-base btn-success" onClick={async () => { 
                            await setDoc(doc(db, "global_learned_answers", item.id), { status: 'verified' }, { merge: true });
                            setAdminLearnedList(adminLearnedList.map(l => l.id === item.id ? {...l, status: 'verified'} : l));
                        }}>Verify</button>
                      )}
                      {!isRejected ? (
                          <button className="btn-base btn-outline-danger" onClick={async () => {
                              const reasonText = rejectionReasons[item.id];
                              if (reasonText && reasonText.trim()) {
                                  // Defense 2: Strict Normalization
                                  const normalizedInput = cleanInputForEval(item.answers[0]);
                                  const actualId = item.baseQuestionId || item.id;
                                  const qDirection = item.direction || 'en-to-ja';

                                  // Update Global State Instantly
                                  setRejectedSynonyms(prev => {
                                      const newMap = { ...prev };
                                      if (!newMap[actualId]) newMap[actualId] = {};
                                      if (!newMap[actualId][qDirection]) newMap[actualId][qDirection] = {};
                                      newMap[actualId][qDirection][normalizedInput] = reasonText;
                                      return newMap;
                                  });

                                  // Defense 1: Race Condition Prevention via arrayUnion
                                  const masterRef = doc(db, "global_learned_answers", "_system_admin_overrides");
                                  const fieldPath = `overrides.${actualId}.${qDirection}`;
                                  try {
                                      await updateDoc(masterRef, {
                                          [fieldPath]: arrayUnion({ answer: normalizedInput, reason: reasonText })
                                      });
                                  } catch (e) {
                                      await setDoc(masterRef, {
                                          overrides: {
                                              [actualId]: {
                                                  [qDirection]: [{ answer: normalizedInput, reason: reasonText }]
                                              }
                                          }
                                      }, { merge: true });
                                  }
                                  
                                  await deleteDoc(doc(db, "global_learned_answers", item.id));
                                  setAdminLearnedList(adminLearnedList.filter(l => l.id !== item.id));
                                  return;
                              }

                              await setDoc(doc(db, "global_learned_answers", item.id), { status: 'rejected' }, { merge: true });
                              setAdminLearnedList(adminLearnedList.map(l => l.id === item.id ? {...l, status: 'rejected'} : l));
                          }}>Reject</button>
                      ) : (
                          <button className="btn-base btn-outline-danger" onClick={async () => {
                              if(!window.confirm('Delete this permanently?')) return;
                              await deleteDoc(doc(db, "global_learned_answers", item.id));
                              setAdminLearnedList(adminLearnedList.filter(l => l.id !== item.id));
                          }} style={{ fontSize: '0.8em' }}>Delete Perm.</button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
              </AnimatePresence>
            </div>
        </motion.div>
    );
}
