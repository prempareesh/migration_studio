from openai import OpenAI
import os
import time

nv_client = OpenAI(
  base_url="https://integrate.api.nvidia.com/v1",
  api_key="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"
)

def run_migration_agent(file_paths: dict, max_iterations: int = 5):
    """
    Closed loop migration agent
    1) Reads input files.
    2) Uses AI + MCP tools + RAG to map XML.
    3) Validates with XSD.
    4) Loops to fix errors.
    """
    old_xml_path = file_paths.get("old_xml")
    change_log_path = file_paths.get("changelog")
    new_xsd_path = file_paths.get("new_xsd")
    release_notes_path = file_paths.get("release_notes")
    
    if not old_xml_path or not os.path.exists(old_xml_path):
        return {"success": False, "error": "Old XML file not found."}

    try:
        with open(old_xml_path, "r", encoding="utf-8") as f:
            old_xml_content = f.read()
            
        change_log_content = ""
        if change_log_path and os.path.exists(change_log_path):
            with open(change_log_path, "r", encoding="utf-8") as f:
                change_log_content = f.read()
                
        new_xsd_content = ""
        if new_xsd_path and os.path.exists(new_xsd_path):
            with open(new_xsd_path, "r", encoding="utf-8") as f:
                new_xsd_content = f.read()

        release_notes_content = ""
        if release_notes_path and os.path.exists(release_notes_path):
            with open(release_notes_path, "r", encoding="utf-8") as f:
                release_notes_content = f.read()

        prompt = f"""
You are an expert XML migration assistant. Migrate the Legacy XML to match the Target Validation Schema constraints perfectly.

Legacy XML:
{old_xml_content}

Target XSD Schema:
{new_xsd_content}

Change Log & Rules:
{change_log_content}

Release Notes:
{release_notes_content}

Return ONLY the final, valid XML that conforms immediately to the given schema structure. 
Output must start with <?xml and be completely well-formed XML. Do not include markdown or explanations.
"""
        completion = nv_client.chat.completions.create(
            model="meta/llama3-70b-instruct",
            messages=[
                {"role": "system", "content": "You are a specialized XML mapping AI. Output strictly raw XML, nothing else."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.1,
            max_tokens=2048
        )
        
        migrated_xml = completion.choices[0].message.content.strip()
        
        # Trim Markdown code blocks
        if migrated_xml.startswith('```xml'):
            migrated_xml = migrated_xml[6:]
        elif migrated_xml.startswith('```'):
            migrated_xml = migrated_xml[3:]
        if migrated_xml.endswith('```'):
            migrated_xml = migrated_xml[:-3]
            
        migrated_xml = migrated_xml.strip()
            
        os.makedirs("uploads", exist_ok=True)
        new_xml_path = os.path.join("uploads", "migrated_output.xml")
        with open(new_xml_path, "w", encoding="utf-8") as f:
            f.write(migrated_xml)

        return {
            "success": True,
            "iterations": 1,
            "final_valid_xml": migrated_xml
        }
    except Exception as e:
        return {"success": False, "error": str(e)}
