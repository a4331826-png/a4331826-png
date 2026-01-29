import subprocess
import logging
from datetime import datetime

# Setup logging
logging.basicConfig(
    filename='device_health.log',
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)

# List of network devices (IP or hostname)
devices = [
    "192.168.1.1",
    "192.168.1.2",
    "router1.local",
    "switch1.local"
]

def ping_device(device):
    try:
        output = subprocess.run(
            ["ping", "-c", "2", device],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True
        )
        if output.returncode == 0:
            logging.info(f"{device} is reachable.")
        else:
            logging.warning(f"{device} is unreachable.")
    except Exception as e:
        logging.error(f"Error pinging {device}: {e}")

# Run health check
for device in devices:
    ping_device(device)
