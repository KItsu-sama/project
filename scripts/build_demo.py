#!/usr/bin/env python3
"""
Build script: Generate demo question bank from full question bank.

Usage:
    python scripts/build_demo.py

Input:  data/questions.json (full schema with taxonomy, groups, provenance, sources, etc.)
Output: data/questions_demo.json (minimal object for frontend static demo)

Output structure:
{
  "taxonomy": [...],           // 23 nodes: subject→grade→topic→subtopic (id, parent_id, level, name, path)
  "question_groups": [...],    // 4 groups for 16 true_false items (id, stem, media)
  "questions": [               // 30 minimal question objects
    {
      "id", "node_id", "question_type", "content", "options",
      "answer_schema", "explanation", "difficulty", "points"
    }
  ]
}

This script should be run:
- After any migration/update to data/questions.json
- In CI/CD pipeline before deploying frontend
"""

import json
from pathlib import Path


def main():
    project_root = Path(__file__).parent.parent
    full_path = project_root / "data" / "questions.json"
    demo_path = project_root / "data" / "questions_demo.json"

    if not full_path.exists():
        raise FileNotFoundError(f"Full question bank not found: {full_path}")

    print(f"Reading {full_path}...")
    full_data = json.loads(full_path.read_text(encoding="utf-8"))

    # Extract minimal question objects for frontend
    demo_questions = []
    for q in full_data.get("questions", []):
        demo_q = {
            "id": q["id"],
            "node_id": q["node_id"],
            "question_type": q["question_type"],
            "content": q["content"],
            "options": q["options"],
            "answer_schema": q["answer_schema"],
            "explanation": q["explanation"],
            "difficulty": q["difficulty"],
            "points": q["points"]
        }
        demo_questions.append(demo_q)

    # Extract taxonomy (needed for TopicPicker, ExamBuilder, stats)
    taxonomy = full_data.get("taxonomy", [])

    # Extract question groups (needed for shared stems in true_false sections)
    question_groups = full_data.get("question_groups", [])

    # Build demo output object
    demo_output = {
        "taxonomy": taxonomy,
        "question_groups": question_groups,
        "questions": demo_questions
    }

    demo_path.write_text(json.dumps(demo_output, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Generated {demo_path}")
    print(f"  Taxonomy nodes: {len(taxonomy)}")
    print(f"  Question groups: {len(question_groups)}")
    print(f"  Questions: {len(demo_questions)}")
    print("Done!")


if __name__ == "__main__":
    main()