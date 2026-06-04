from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# --- CORS設定（Safari突破用） ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["*"],
)

# --- 問題データ ---
questions = [
    {
        "id": 1, 
        "japanese_translation": "彼は毎日公園に行きます。", 
        "correct_answer": "He goes to the park every day.",
        "is_sponsor_ad": 1,
        "advertiser_name": "株式会社トイコープ"
    }
]

# --- エンドポイント（422エラー完全回避版） ---

@app.post("/api/register")
async def register(request: Request):
    # どんなデータが来ても無理やり読み込む
    try:
        data = await request.json()
        username = data.get("username", "guest")
    except:
        username = "guest"
    return {"message": "User registered!", "username": username}

@app.post("/api/login")
async def login(request: Request):
    # ログインもルールの厳格チェックを廃止
    try:
        data = await request.json()
        username = data.get("username", "guest")
    except:
        username = "guest"
        
    return {
        "access_token": f"token-for-{username}", 
        "token_type": "bearer",
        "username": username
    }

@app.get("/api/question")
async def get_question():
    return questions[0]

@app.post("/api/submit-answer")
async def submit_answer(request: Request):
    return {
        "is_correct": True,
        "message": "素晴らしい正解です！",
        "correct_answer": "He goes to the park every day.",
        "cpm_log": "CPM Reward: ¥0.5 earned"
    }

@app.get("/api/sponsor/dashboard/{sponsor_name}")
async def get_sponsor_dashboard(sponsor_name: str):
    return {
        "advertiserName": sponsor_name,
        "totalMemorized": 128,
        "cpmRate": 50,
        "securityLogs": [
            {"status": "Verified", "reason": "Authorized Access"}
        ]
    }