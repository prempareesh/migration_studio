import sys
import os

# Expose ai-agent module
ai_agent_path = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../ai-agent"))
if ai_agent_path not in sys.path:
    sys.path.append(ai_agent_path)

from agent import run_migration_agent

def perform_migration(file_paths: dict):
    # Call the AI agent pipeline
    return run_migration_agent(file_paths, max_iterations=5)
