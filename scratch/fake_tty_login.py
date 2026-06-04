import pty
import sys

def main():
    print("Attempting to open the Google Account selection screen on your Mac...")
    try:
        # Spawn the Firebase login command inside a pseudo-terminal (TTY)
        pty.spawn(["npx", "firebase-tools", "login", "--reauth"])
    except Exception as e:
        print(f"Error spawning TTY process: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()
