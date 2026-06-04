import subprocess
import os

list_file = './frontend/public/assets/audio/n5_mock1/temp_19/filelist.txt'
if os.path.exists('./frontend/public/assets/audio/n5_mock1/temp_19'):
    print("Folder exists.")
else:
    print("Folder does not exist, running the current process to see what FFMPEG says.")
