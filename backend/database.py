from sqlalchemy import create_engine, Column, Integer, String, Float, ForeignKey, DateTime
from sqlalchemy.orm import declarative_base, sessionmaker
from datetime import datetime

# データベースの接続設定
SQLALCHEMY_DATABASE_URL = "sqlite:///./eagle.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    hashed_password = Column(String)

class LearningContent(Base):
    __tablename__ = "learning_contents"
    id = Column(Integer, primary_key=True, index=True)
    category = Column(String, index=True)
    english_text = Column(String, nullable=False)
    japanese_translation = Column(String, nullable=False)
    is_sponsor_ad = Column(Integer, default=0)
    advertiser_name = Column(String, nullable=True)
    cpm_rate = Column(Float, default=0.0)

class UserProgress(Base):
    __tablename__ = "user_progress"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    content_id = Column(Integer, ForeignKey("learning_contents.id"))
    review_stage = Column(Integer, default=0)
    last_reviewed_at = Column(DateTime, nullable=True)
    is_memorized = Column(Integer, default=0)

class SecurityLog(Base):
    __tablename__ = "security_logs"
    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.utcnow)
    user_id = Column(Integer, ForeignKey("users.id"))
    content_id = Column(Integer, ForeignKey("learning_contents.id"))
    status = Column(String)
    reason = Column(String)

Base.metadata.create_all(bind=engine)