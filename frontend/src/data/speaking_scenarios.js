export const SPEAKING_SCENARIOS = [
    {
        id: 'scenario_restaurant_01',
        title: 'Booking a table & Ordering',
        context: 'You are at a Japanese restaurant in Tokyo. The waiter greets you. Let them know how many people are in your group, and order some food.',
        difficulty: 'Beginner',
        goals: [
            'Tell the waiter the number of people in your party.',
            'Ask for the menu or recommendations.',
            'Order at least one drink and one food item.'
        ],
        icon: '🍽️',
        initiator: 'user',
        setupMessage: {
            japanese: 'レストランに入店しました。店員さんに「すみません」と声をかけ、人数を伝えましょう！',
            english: 'You have entered the restaurant. Say "Excuse me" and tell the staff your party size!'
        }
    },
    {
        id: 'scenario_directions_01',
        title: 'Asking for Directions to the Station',
        context: 'You are lost in Shinjuku and need to find the station. Ask a friendly passerby for help.',
        difficulty: 'Beginner',
        goals: [
            'Politely get the person\'s attention (Excuse me).',
            'Ask where the nearest train station is.',
            'Thank them for the help.'
        ],
        icon: '🗺️',
        initiator: 'user',
        setupMessage: {
            japanese: '駅への道を探しています。通りすがりの人に話しかけてみましょう！',
            english: 'You are looking for the station. Speak to a passerby to start the conversation!'
        }
    },
    {
        id: 'scenario_store_01',
        title: 'Shopping at a Convenience Store',
        context: 'You are at a convenience store. You want to buy a bento and ask them to warm it up.',
        difficulty: 'Beginner',
        goals: [
            'Bring the item to the register.',
            'Ask them to warm up the bento.',
            'Pay for the items.'
        ],
        icon: '🏪',
        initiator: 'user',
        setupMessage: {
            japanese: 'レジに商品を持ってきました。店員さんに「これをお願いします。お弁当を温めてください」と伝えてみましょう！',
            english: 'You brought an item to the register. Ask the staff to kindly warm up your bento box!'
        }
    }
];
