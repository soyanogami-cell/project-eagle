# 1. ベースとなるPythonのイメージ
FROM python:3.11-slim

ENV PYTHONUNBUFFERED=True

# 2. フォルダの作成
WORKDIR /app

# 3. 必要なライブラリをインストール
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# 4. プログラム本体をコピー
COPY . .

# 5. アプリを起動する
CMD uvicorn main:app --host 0.0.0.0 --port ${PORT:-8080}