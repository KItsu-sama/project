#!/usr/bin/env python3
"""
Migrate questions from frontend/script.js to new schema format v2.
Output: data/questions.json
"""

import json
import uuid
from datetime import datetime, timezone
from pathlib import Path


def generate_uuid():
    return str(uuid.uuid4())


def text_block(text: str):
    return {"type": "text", "text": text}


def math_block(latex: str):
    return {"type": "math", "latex": latex}


def rich_text(text: str):
    """Convert plain text to rich_content array (simple text block)."""
    return [text_block(text)]


def build_taxonomy():
    """Build the taxonomy tree for History 11."""
    nodes = []
    
    # Subject: History
    subject_id = generate_uuid()
    nodes.append({
        "id": subject_id,
        "parent_id": None,
        "level": "subject",
        "name": "Lịch sử",
        "path": "history"
    })
    
    # Grade 11
    grade_id = generate_uuid()
    nodes.append({
        "id": grade_id,
        "parent_id": subject_id,
        "level": "grade",
        "name": "Khối 11",
        "path": "history/11"
    })
    
    # Topics
    topics = {
        "capitalism": ("Chủ nghĩa tư bản", "history/11/capitalism"),
        "imperialism": ("Đế quốc chủ nghĩa", "history/11/imperialism"),
        "french_revolution": ("Cách mạng Pháp 1789", "history/11/french-revolution"),
        "meiji_restoration": ("Duy tân Minh Trị", "history/11/meiji-restoration"),
        "colonialism": ("Thực dân Pháp ở Việt Nam", "history/11/colonialism"),
        "modern_capitalism": ("CNTC hiện đại", "history/11/modern-capitalism"),
        "monopoly": ("Tổ chức độc quyền", "history/11/monopoly"),
        "enlightenment": ("Triết học Ánh sáng", "history/11/enlightenment"),
    }
    
    topic_ids = {}
    for key, (name, path) in topics.items():
        tid = generate_uuid()
        topic_ids[key] = tid
        nodes.append({
            "id": tid,
            "parent_id": grade_id,
            "level": "topic",
            "name": name,
            "path": path
        })
    
    # Subtopics
    subtopics = {
        "capitalism_establishment": ("Thời kỳ xác lập CNTC", topic_ids["capitalism"], "history/11/capitalism/establishment"),
        "capitalism_monopoly": ("Hình thành độc quyền", topic_ids["monopoly"], "history/11/monopoly/formation"),
        "imperialism_colonies": ("Hệ thống thuộc địa", topic_ids["imperialism"], "history/11/imperialism/colonies"),
        "imperialism_methods": ("Phương thức xâm lược", topic_ids["imperialism"], "history/11/imperialism/methods"),
        "modern_capitalism_features": ("Đặc điểm CNTC hiện đại", topic_ids["modern_capitalism"], "history/11/modern-capitalism/features"),
        "modern_capitalism_potential": ("Tiềm năng CNTC hiện đại", topic_ids["modern_capitalism"], "history/11/modern-capitalism/potential"),
        "french_revolution_causes": ("Nguyên nhân Cách mạng Pháp", topic_ids["french_revolution"], "history/11/french-revolution/causes"),
        "french_revolution_enlightenment": ("Tác động Triết học Ánh sáng", topic_ids["enlightenment"], "history/11/enlightenment/impact"),
        "meiji_restoration": ("Duy tân Minh Trị", topic_ids["meiji_restoration"], "history/11/meiji-restoration/overview"),
        "french_colonial_economy": ("Kinh tế thuộc địa Pháp", topic_ids["colonialism"], "history/11/colonialism/economy"),
        "bourgeois_revolution_goals": ("Mục tiêu cách mạng tư sản", topic_ids["capitalism"], "history/11/capitalism/revolution-goals"),
        "social_premise": ("Tiền đề xã hội", topic_ids["capitalism"], "history/11/capitalism/social-premise"),
        "us_monopoly_power": ("Quyền lực độc quyền Mỹ", topic_ids["monopoly"], "history/11/monopoly/us-power"),
    }
    
    subtopic_ids = {}
    for key, (name, parent, path) in subtopics.items():
        sid = generate_uuid()
        subtopic_ids[key] = sid
        nodes.append({
            "id": sid,
            "parent_id": parent,
            "level": "subtopic",
            "name": name,
            "path": path
        })
    
    return nodes, {
        "subject_id": subject_id,
        "grade_id": grade_id,
        "topic_ids": topic_ids,
        "subtopic_ids": subtopic_ids
    }


def build_questions(taxonomy_map):
    """Build all 30 questions in new schema format v2."""
    questions = []
    provenance = []
    groups = []
    
    subtopic_ids = taxonomy_map["subtopic_ids"]
    source_id = generate_uuid()
    contributor_id = "system_migration"
    created_at = datetime.now(timezone.utc).isoformat().replace('+00:00', 'Z')
    curriculum = "2025-2026"
    
    # Helper to create question
    def add_q(qid, group_id, node_key, qtype, cognitive, difficulty, content, options, answer_schema, explanation, points):
        node_id = subtopic_ids[node_key]
        question = {
            "id": qid,
            "group_id": group_id,
            "node_id": node_id,
            "curriculum": curriculum,
            "cognitive_level": cognitive,
            "question_type": qtype,
            "difficulty": difficulty,
            "content": content,
            "options": options,
            "answer_schema": answer_schema,
            "explanation": explanation,
            "points": points,
            "source_id": source_id,
            "status": "approved",
            "version": 1
        }
        questions.append(question)
        provenance.append({
            "question_id": qid,
            "source_id": source_id,
            "status": "approved",
            "contributor_id": contributor_id,
            "created_at": created_at,
            "reviewed_at": created_at
        })
        return question
    
    # ========== PART I: 12 single_choice (MCQ) questions ==========
    
    # I-1: Tổ chức độc quyền
    add_q(
        generate_uuid(), None, "capitalism_monopoly", "single_choice", "recall", 2,
        rich_text("Đâu không phải một loại tổ chức độc quyền?"),
        [rich_text(opt) for opt in ["Syndicate", "Composition", "Cartel", "Trust"]],
        {"type": "single_choice", "correct_index": 1},
        rich_text("Composition không phải là một loại tổ chức độc quyền. Các loại tổ chức độc quyền chính: Cartel, Syndicate, Trust, Concern, Konzern."),
        0.25
    )
    
    # I-2: Đặc điểm mới CNTC hiện đại
    add_q(
        generate_uuid(), None, "modern_capitalism_features", "single_choice", "understanding", 2,
        rich_text("Đặc điểm mới của Chủ nghĩa tư bản hiện đại là"),
        [rich_text(opt) for opt in ["Chủ nghĩa tư bản tự do cạnh tranh", "Chủ nghĩa tư bản toàn cầu hóa", "Chủ nghĩa tư bản độc quyền", "Chủ nghĩa tư bản công nghiệp"]],
        {"type": "single_choice", "correct_index": 1},
        rich_text("Chủ nghĩa tư bản toàn cầu hóa là đặc điểm mới của CNTC hiện đại, khác với CNTC độc quyền (giai đoạn trước) và CNTC tự do cạnh tranh (giai đoạn đầu)."),
        0.25
    )
    
    # I-3: Biểu hiện mới tiêu biểu
    add_q(
        generate_uuid(), None, "modern_capitalism_features", "single_choice", "analyze", 3,
        rich_text("Một trong những biểu hiện mới tiêu biểu của chủ nghĩa tư bản hiện đại là gì?"),
        [rich_text(opt) for opt in [
            "Sự đảm bảo công bằng tài chính và nguồn nhân lực chất lượng cao giữa các công ty lớn với các công ty nhỏ",
            "Sự kết hợp khoa học công nghệ hiện đại với những giá trị truyền thống được đề cao",
            "Sự kết hợp sức mạnh kinh tế của các tổ chức độc quyền tư nhân với sức mạnh chính trị của nhà nước tư bản",
            "Tất cả các đáp án trên"
        ]],
        {"type": "single_choice", "correct_index": 2},
        rich_text("Biểu hiện mới tiêu biểu của CNTC hiện đại là sự kết hợp (liên minh) giữa sức mạnh kinh tế của các tổ chức độc quyền tư nhân với sức mạnh chính trị của nhà nước tư bản - hình thành độc quyền nhà nước."),
        0.25
    )
    
    # I-4: Giai cấp giàu có nhưng không có quyền lực chính trị
    add_q(
        generate_uuid(), None, "social_premise", "single_choice", "understanding", 2,
        rich_text("Vào thế kỉ XVI đến đầu thế kỉ XX, giai cấp nào sau đây tuy giàu có về kinh tế nhưng không có quyền lực chính trị tương xứng trong xã hội?"),
        [rich_text(opt) for opt in ["Giai cấp nông dân, dân nghèo thành thị", "Quý tộc phong kiến, địa chủ", "Giai cấp tư sản và đồng minh", "Giai cấp công nhân, thợ thủ công"]],
        {"type": "single_choice", "correct_index": 2},
        rich_text("Giai cấp tư sản và đồng minh trong giai đoạn này đã tích lũy được lực lượng kinh tế nhưng chưa nắm được quyền lực chính trị (do quyền lực còn thuộc về quý tộc phong kiến/nhà vua)."),
        0.25
    )
    
    # I-5: Kinh tế nông nghiệp Pháp giữa thế kỉ XVIII
    add_q(
        generate_uuid(), None, "french_colonial_economy", "single_choice", "recall", 1,
        rich_text("Tình hình kinh tế nông nghiệp ở Pháp đến giữa thế kỉ XVIII, có đặc điểm là"),
        [rich_text(opt) for opt in ["được cơ giới hóa toàn bộ", "nông nghiệp phát triển nhanh chóng", "nông nghiệp vẫn rất lạc hậu", "phụ thuộc vào bên ngoài"]],
        {"type": "single_choice", "correct_index": 2},
        rich_text("Nông nghiệp Pháp giữa thế kỉ XVIII vẫn rất lạc hậu, sản xuất thủ công, công cụ làm việc thô sơ, phương pháp canh tác lạc hậu - đây là một trong những nguyên nhân dẫn đến Cách mạng Pháp 1789."),
        0.25
    )
    
    # I-6: Duy tân Minh Trị
    add_q(
        generate_uuid(), None, "meiji_restoration", "single_choice", "understanding", 2,
        rich_text("Ở châu Á, cuộc Duy tân Minh Trị bắt đầu từ năm 1868, đã đưa Nhật Bản:"),
        [rich_text(opt) for opt in [
            "Từ một nước phong kiến trở thành nước tư bản chủ nghĩa",
            "Từ một nước cộng sản chủ nghĩa trở thành một nước tư bản chủ nghĩa",
            "Từ một nước phong kiến trở thành nước vô sản chủ nghĩa",
            "Từ một nước với chế độ quân chủ lập hiến trở thành một nước với chế độ cộng hoà tổng thống"
        ]],
        {"type": "single_choice", "correct_index": 0},
        rich_text("Duy tân Minh Trị (1868) đã chuyển Nhật Bản từ chế độ phong kiến (Bakufu Tokugawa) sang nước tư bản chủ nghĩa hiện đại theo mô hình phương Tây."),
        0.25
    )
    
    # I-7: Thời kỳ xác lập CNTC
    add_q(
        generate_uuid(), None, "capitalism_establishment", "single_choice", "understanding", 2,
        rich_text("Thời kỳ xác lập chủ nghĩa tư bản là thời kỳ:"),
        [rich_text(opt) for opt in ["Hình thành độc quyền", "Áp bức bóc lột của chính quyền đối với giai cấp tư sản", "Áp bức đè nén của giai cấp tư sản đối với chính quyền", "Tự do cạnh tranh"]],
        {"type": "single_choice", "correct_index": 3},
        rich_text("Thời kỳ xác lập CNTC (từ thế kỉ XVI đến giữa thế kỉ XIX) là thời kỳ tư bản chủ nghĩa tự do cạnh tranh, chưa hình thành độc quyền."),
        0.25
    )
    
    # I-8: Đẳng cấp thứ nhất xã hội Pháp
    add_q(
        generate_uuid(), None, "french_revolution_causes", "single_choice", "recall", 1,
        rich_text("Lực lượng nào sau đây thuộc Đẳng cấp thứ nhất trong xã hội Pháp (từ cuối thế kỉ XVIII)?"),
        [rich_text(opt) for opt in ["Tăng lữ Giáo hội", "Bình dân thành thị", "Giai cấp tư sản", "Nông dân"]],
        {"type": "single_choice", "correct_index": 0},
        rich_text("Đẳng cấp thứ nhất (Đẳng cấp Thần quyền) là Tăng lữ Giáo hội. Đẳng cấp thứ hai là Quý tộc. Đẳng cấp thứ ba bao gồm Tư sản, nông dân, công nhân..."),
        0.25
    )
    
    # I-9: Mục tiêu đấu tranh cách mạng tư sản
    add_q(
        generate_uuid(), None, "bourgeois_revolution_goals", "single_choice", "understanding", 2,
        rich_text("Mục tiêu đấu tranh của các cuộc cách mạng tư sản từ giữa thế kỉ XVI đến đầu thế kỉ XX là"),
        [rich_text(opt) for opt in ["xác lập sự thống trị của chủ nghĩa thực dân", "xóa bỏ ách áp bức bóc lột của phong kiến, thực dân", "đưa giai cấp công nhân lên nắm chính quyền", "xóa bỏ triệt để những mâu thuẫn trong xã hội"]],
        {"type": "single_choice", "correct_index": 1},
        rich_text("Mục tiêu của cách mạng tư sản là xóa bỏ chế độ phong kiến, thực dân để xác lập chế độ tư bản chủ nghĩa - quyền lực của giai cấp tư sản."),
        0.25
    )
    
    # I-10: Đế quốc "Mặt Trời không bao giờ lặn"
    add_q(
        generate_uuid(), None, "imperialism_colonies", "single_choice", "recall", 1,
        rich_text("Trong số các nước đế quốc, nước nào được mệnh danh là 'đế quốc mà Mặt Trời không bao giờ lặn'?"),
        [rich_text(opt) for opt in ["Anh", "Pháp", "Mỹ", "Đức"]],
        {"type": "single_choice", "correct_index": 0},
        rich_text("Anh được mệnh danh là 'đế quốc mà Mặt Trời không bao giờ lặn' vì hệ thống thuộc địa của Anh trải rộng khắp các lục địa, luôn có mặt trời chiếu rọi vào ít nhất một thuộc địa."),
        0.25
    )
    
    # I-11: Chính sách cai trị hà khắc
    add_q(
        generate_uuid(), None, "imperialism_methods", "single_choice", "analyze", 3,
        rich_text("Chính sách cai trị hà khắc của chính quốc đối với thuộc địa về kinh tế đã"),
        [rich_text(opt) for opt in ["tạo ra rào cản đối với sự phát triển kinh tế tư bản chủ nghĩa", "hình thành thị trường dân tộc thống nhất ở các nước", "làm suy thoái và trầm trọng hơn các ngành kinh tế", "thúc đẩy kinh tế tư bản chủ nghĩa phát triển mạnh mẽ"]],
        {"type": "single_choice", "correct_index": 0},
        rich_text("Chính sách cai trị hà khắc, bóc lột của chính quốc (chế độ độc quyền thương mại, cấm công nghiệp hóa thuộc địa...) tạo ra rào cản lớn cho sự phát triển kinh tế tư bản chủ nghĩa tại các thuộc địa."),
        0.25
    )
    
    # I-12: Tiền đề các cuộc cách mạng tư sản
    add_q(
        generate_uuid(), None, "social_premise", "single_choice", "understanding", 2,
        rich_text("Các cuộc cách mạng tư sản (giữa thế kỉ XVI đến đầu thế kỉ XX) nổ ra và thắng lợi xuất phát từ tiền đề nào sau đây?"),
        [rich_text(opt) for opt in ["Tiền đề về kỹ thuật", "Tiền đề về quân sự", "Tiền đề về văn hóa", "Tiền đề về kinh tế"]],
        {"type": "single_choice", "correct_index": 3},
        rich_text("Các cuộc cách mạng tư sản nổ ra và thắng lợi xuất phát từ tiền đề KINH TẾ: sự phát triển của quan hệ sản xuất tư bản chủ nghĩa trong lòng xã hội phong kiến, giai cấp tư sản hình thành và lớn mạnh."),
        0.25
    )
    
    # ========== PART II: 16 true_false questions (grouped by stem) ==========
    
    # Group 1: Bảng dữ liệu nước đế quốc và thuộc địa năm 1914
    group1_id = generate_uuid()
    groups.append({
        "id": group1_id,
        "stem": rich_text("Bảng thống kê diện tích và dân số thuộc địa của 4 nước đế quốc (Anh, Pháp, Đức, Nga) năm 1914:\n- Anh: 33,5 triệu km², 393,5 triệu dân\n- Nga: 17,4 triệu km², 129,4 triệu dân\n- Pháp: 10,6 triệu km², 55,5 triệu dân\n- Đức: 2,9 triệu km², 12,3 triệu dân"),
        "media": []
    })
    
    # II-1a
    add_q(generate_uuid(), group1_id, "imperialism_colonies", "true_false", "apply", 2,
          rich_text("Trong số các nước được thống kê, Nga là nước có diện tích thuộc địa đứng thứ hai."),
          [rich_text("Đúng"), rich_text("Sai")],
          {"type": "true_false", "correct_value": True},
          rich_text("Đúng. Diện tích thuộc địa: Anh 33,5; Nga 17,4; Pháp 10,6; Đức 2,9 (triệu km²). Nga đứng thứ 2 sau Anh."),
          0.25)
    
    # II-1b
    add_q(generate_uuid(), group1_id, "imperialism_colonies", "true_false", "apply", 3,
          rich_text("Pháp có diện tích thuộc địa gấp hơn 5 lần của Đức."),
          [rich_text("Đúng"), rich_text("Sai")],
          {"type": "true_false", "correct_value": False},
          rich_text("Sai. Pháp: 10,6 triệu km²; Đức: 2,9 triệu km². 10,6 / 2,9 ≈ 3,65 lần - KHÔNG gấp hơn 5 lần."),
          0.25)
    
    # II-1c
    add_q(generate_uuid(), group1_id, "imperialism_colonies", "true_false", "recall", 1,
          rich_text("Anh là nước có hệ thống thuộc địa rộng lớn nhất thế giới."),
          [rich_text("Đúng"), rich_text("Sai")],
          {"type": "true_false", "correct_value": True},
          rich_text("Đúng. Anh có diện tích thuộc địa 33,5 triệu km² và dân số thuộc địa 393,5 triệu - lớn nhất trong 4 nước đế quốc được thống kê và trên thế giới lúc bấy giờ."),
          0.25)
    
    # II-1d
    add_q(generate_uuid(), group1_id, "imperialism_colonies", "true_false", "apply", 3,
          rich_text("Diện tích thuộc địa của Anh nhiều hơn cả diện tích thuộc địa của Nga, Pháp, Đức cộng lại."),
          [rich_text("Đúng"), rich_text("Sai")],
          {"type": "true_false", "correct_value": True},
          rich_text("Đúng. Anh: 33,5 triệu km². Nga+Pháp+Đức = 17,4+10,6+2,9 = 30,9 triệu km². 33,5 > 30,9, nên diện tích thuộc địa Anh lớn hơn tổng 3 nước kia."),
          0.25)
    
    # Group 2: Đoạn tư liệu về đế quốc chủ nghĩa
    group2_id = generate_uuid()
    groups.append({
        "id": group2_id,
        "stem": rich_text("Cuối thế kỉ XIX đầu thế kỉ XX, các nước tư bản chủ nghĩa chuyển sang giai đoạn đế quốc chủ nghĩa. Các nước đế quốc xâm lược thuộc địa bằng nhiều phương thức khác nhau. Chủ nghĩa đế quốc ra đời gắn liền với chính sách mở rộng và duy trì quyền kiểm soát hoặc ảnh hưởng đối với các quốc gia hay dân tộc yếu hơn. Sử dụng sức mạnh quân sự là phương thức xâm lược thuộc địa chủ yếu của các nước tư bản châu Âu."),
        "media": []
    })
    
    # II-2a
    add_q(generate_uuid(), group2_id, "imperialism_methods", "true_false", "understanding", 2,
          rich_text("Cuối thế kỉ XIX đầu thế kỉ XX, các nước tư bản chủ nghĩa chuyển sang giai đoạn đế quốc chủ nghĩa."),
          [rich_text("Đúng"), rich_text("Sai")],
          {"type": "true_false", "correct_value": True},
          rich_text("Đúng. Đây là nhận định chính xác về thời kỳ hình thành đế quốc chủ nghĩa (từ cuối XIX - đầu XX)."),
          0.25)
    
    # II-2b
    add_q(generate_uuid(), group2_id, "imperialism_methods", "true_false", "understanding", 2,
          rich_text("Các nước đế quốc xâm lược thuộc địa bằng nhiều phương thức khác nhau."),
          [rich_text("Đúng"), rich_text("Sai")],
          {"type": "true_false", "correct_value": True},
          rich_text("Đúng. Các phương thức: quân sự (chiến tranh, cường ép), chính trị (bảo hộ, hiệp định bất bình đẳng), kinh tế (đầu tư, vay nợ, kiểm soát tài nguyên), văn hóa (tôn giáo, giáo dục)..."),
          0.25)
    
    # II-2c
    add_q(generate_uuid(), group2_id, "imperialism_methods", "true_false", "analyze", 3,
          rich_text("Chủ nghĩa đế quốc ra đời gắn liền với chính sách mở rộng và duy trì quyền kiểm soát hoặc ảnh hưởng đối với các quốc gia hay dân tộc yếu hơn ở châu Âu và châu Mỹ."),
          [rich_text("Đúng"), rich_text("Sai")],
          {"type": "true_false", "correct_value": False},
          rich_text("Sai. Đế quốc chủ nghĩa xâm lược chủ yếu ở CHÂU Á, CHÂU PHI, CHÂU MỸ LATINH - các quốc gia dân tộc yếu hơn ở các lục địa này, KHÔNG phải ở châu Âu và châu Mỹ (chính là nơi các nước đế quốc nằm)."),
          0.25)
    
    # II-2d
    add_q(generate_uuid(), group2_id, "imperialism_methods", "true_false", "understanding", 2,
          rich_text("Sử dụng sức mạnh quân sự là phương thức xâm lược thuộc địa chủ yếu của các nước tư bản châu Âu."),
          [rich_text("Đúng"), rich_text("Sai")],
          {"type": "true_false", "correct_value": True},
          rich_text("Đúng. Vũ lực quân sự (chiến tranh xâm lược, cường ép ký hiệp ước...) là phương thức chủ yếu và trực tiếp nhất để thiết lập quyền cai trị thuộc địa."),
          0.25)
    
    # Group 3: Sơ đồ tiềm năng CNTC hiện đại
    group3_id = generate_uuid()
    groups.append({
        "id": group3_id,
        "stem": rich_text("Sơ đồ tiềm năng của Chủ nghĩa tư bản hiện đại:\n- Có ưu thế trong việc sử dụng những thành tựu của cách mạng khoa học - kỹ thuật\n- Có bề dày kinh nghiệm và phương pháp quản lý kinh tế\n- Có khả năng tự điều chỉnh để tồn tại và phát triển\n- Trong tương lai, các nước tư bản phát triển trở thành trung tâm kinh tế, tài chính thế giới"),
        "media": []
    })
    
    # II-3a
    add_q(generate_uuid(), group3_id, "modern_capitalism_potential", "true_false", "understanding", 2,
          rich_text("Chủ nghĩa tư bản hiện đại có ưu thế trong việc sử dụng những thành tựu của cách mạng khoa học - kỹ thuật."),
          [rich_text("Đúng"), rich_text("Sai")],
          {"type": "true_false", "correct_value": True},
          rich_text("Đúng. CNTC hiện đại dẫn đầu về khoa học - công nghệ, áp dụng Cách mạng công nghiệp 4.0 vào sản xuất, tạo ưu thế cạnh tranh lớn."),
          0.25)
    
    # II-3b
    add_q(generate_uuid(), group3_id, "modern_capitalism_potential", "true_false", "understanding", 2,
          rich_text("Chủ nghĩa tư bản hiện đại không có bề dày kinh nghiệm và phương pháp quản lý kinh tế."),
          [rich_text("Đúng"), rich_text("Sai")],
          {"type": "true_false", "correct_value": False},
          rich_text("Sai. CNTC hiện đại CÓ bề dày kinh nghiệm và phương pháp quản lý kinh tế, có nền tảng pháp chế hoàn chỉnh - đây là một trong những tiềm năng/tự biến của nó."),
          0.25)
    
    # II-3c
    add_q(generate_uuid(), group3_id, "modern_capitalism_potential", "true_false", "analyze", 3,
          rich_text("Chủ nghĩa tư bản hiện đại có khả năng tự điều chỉnh để tồn tại và phát triển."),
          [rich_text("Đúng"), rich_text("Sai")],
          {"type": "true_false", "correct_value": True},
          rich_text("Đúng. Khả năng tự điều chỉnh (thông qua chính sách kinh tế, xã hội, cải cách...) là đặc điểm giúp CNTC hiện đại tồn tại và phát triển qua nhiều khủng hoảng."),
          0.25)
    
    # II-3d
    add_q(generate_uuid(), group3_id, "modern_capitalism_potential", "true_false", "evaluate", 3,
          rich_text("Trong tương lai, các nước tư bản phát triển trở thành trung tâm kinh tế, tài chính thế giới."),
          [rich_text("Đúng"), rich_text("Sai")],
          {"type": "true_false", "correct_value": True},
          rich_text("Đúng. Xu hướng toàn cầu hóa và vị thế của các nước tư bản phát triển (G7, OECD...) khiến chúng tiếp tục là trung tâm kinh tế, tài chính, công nghệ toàn cầu."),
          0.25)
    
    # Group 4: Bức tranh biếm họa "Quyền lực các tổ chức độc quyền ở Mỹ"
    group4_id = generate_uuid()
    groups.append({
        "id": group4_id,
        "stem": rich_text("Bức tranh biếm họa \"Quyền lực các tổ chức độc quyền ở Mỹ\": Hình ảnh một con mãng xà khổng lồ (trên người có chữ 'monopoly') quấn chặt vào Nhà Trắng (White House), há miệng đe dọa nuốt chửng."),
        "media": []
    })
    
    # II-4a
    add_q(generate_uuid(), group4_id, "us_monopoly_power", "true_false", "analyze", 3,
          rich_text("Hình ảnh con mãng xà khổng lồ là biểu tượng quyền lực của các tổ chức độc quyền Mỹ."),
          [rich_text("Đúng"), rich_text("Sai")],
          {"type": "true_false", "correct_value": True},
          rich_text("Đúng. Con mãng xà (boa/rắn hùm) trên người có chữ 'monopoly' (độc quyền) là hình ảnh ẩn dụ cho quyền lực to lớn, đáng sợ của các trust/tổ chức độc quyền."),
          0.25)
    
    # II-4b
    add_q(generate_uuid(), group4_id, "us_monopoly_power", "true_false", "analyze", 3,
          rich_text("Nữ thần Tự do đại diện người dân, tinh thần Mỹ nắm quyền lực tòa nhà quốc hội Mỹ."),
          [rich_text("Đúng"), rich_text("Sai")],
          {"type": "true_false", "correct_value": False},
          rich_text("Sai. Bức tranh miêu tả con mãng xà quấn vào NHÀ TRẮNG (White House - Tổng thống), không phải Quốc hội. Không có Nữ thần Tự do trong mô tả này."),
          0.25)
    
    # II-4c
    add_q(generate_uuid(), group4_id, "us_monopoly_power", "true_false", "evaluate", 3,
          rich_text("Các tổ chức độc quyền Mỹ cấu kết chặt chẽ và chi phối nhà nước tư sản."),
          [rich_text("Đúng"), rich_text("Sai")],
          {"type": "true_false", "correct_value": True},
          rich_text("Đúng. Đây chính là nội dung cốt lõi của bức tranh biếm họa: độc quyền kinh tế (mãng xà) quấn chặt vào quyền lực chính trị (Nhà Trắng), thể hiện sự cấu kết độc quyền - nhà nước."),
          0.25)
    
    # II-4d
    add_q(generate_uuid(), group4_id, "us_monopoly_power", "true_false", "evaluate", 3,
          rich_text("Tổ chức độc quyền không thể chi phối đến nhà nước và nhân dân Mỹ."),
          [rich_text("Đúng"), rich_text("Sai")],
          {"type": "true_false", "correct_value": False},
          rich_text("Sai. Ngược lại, bức tranh phản ánh thực tế tổ chức độc quyền ĐÃ chi phối được nhà nước (quấn Nhà Trắng) và đe dọa nhân dân (há miệng nuốt chửng)."),
          0.25)
    
    # ========== PART III: 2 Essay questions ==========
    
    # III-1: Tiền đề xã hội
    add_q(generate_uuid(), None, "social_premise", "essay", "create", 4,
          rich_text("Trình bày tiền đề xã hội của các cuộc cách mạng tư sản (2 điểm)"),
          [],
          {"type": "essay", "rubric": "Tiền đề xã hội: (1) Giai cấp tư sản hình thành, lớn mạnh về kinh tế, yêu cầu quyền lực chính trị (0.5đ). (2) Giai cấp công nhân ra đời, trở thành lực lượng cơ bản của cách mạng (0.5đ). (3) Mâu thuẫn cơ bản: QSX TBCN mọc nở trong lòng XHCN phong kiến bị kìm hãm bởi quan hệ sản xuất phong kiến (1đ)."},
          rich_text("Tiền đề xã hội: (1) Giai cấp tư sản hình thành, lớn mạnh về kinh tế, yêu cầu quyền lực chính trị. (2) Giai cấp công nhân ra đời, trở thành lực lượng cơ bản của cách mạng. (3) Mâu thuẫn cơ bản: QSX TBCN mọc nở trong lòng XHCN phong kiến bị kìm hãm bởi quan hệ sản xuất phong kiến."),
          2.0)
    
    # III-2: Triết học Ánh sáng
    add_q(generate_uuid(), None, "french_revolution_enlightenment", "essay", "evaluate", 4,
          rich_text("Triết học Ánh sáng đã tác động như thế nào đến sự bùng nổ của cách mạng tư sản Pháp? (1 điểm)"),
          [],
          {"type": "essay", "rubric": "Triết học Ánh sáng (Voltaire, Rousseau, Montesquieu...): (1) Phê phán, bác bỏ tư tưởng thần quyền vua quyền, chế độ phong kiến (0.3đ). (2) Tuyên truyền tự do, bình đẳng, nhân quyền, phân quyền ba bộ (0.4đ). (3) Chuẩn bị điều kiện tư tưởng, lý luận cho Cách mạng Pháp bùng nổ năm 1789 (0.3đ)."},
          rich_text("Triết học Ánh sáng (Voltaire, Rousseau, Montesquieu...): (1) Phê phán, bác bỏ tư tưởng thần quyền vua quyền, chế độ phong kiến. (2) Tuyên truyền tự do, bình đẳng, nhân quyền, phân quyền ba bộ. (3) Chuẩn bị điều kiện tư tưởng, lý luận cho Cách mạng Pháp bùng nổ năm 1789."),
          1.0)
    
    return questions, provenance, groups, source_id


def build_source(source_id):
    """Build the source record."""
    return {
        "id": source_id,
        "name": "Đề kiểm tra giữa kì I - Môn Lịch Sử 11 - Trường THPT Nam Hà - Mã 104",
        "kind": "exam",
        "exam_code": "104",
        "year": 2024,
        "license": "Giáo dục - sử dụng cho mục đích ôn tập phi thương mại",
        "original_file_ref": "original_exam_paper.pdf"
    }


def validate_output(data, schema_path):
    """Validate output against JSON schema."""
    try:
        import jsonschema
    except ImportError:
        print("jsonschema not installed, skipping validation")
        return True
    
    with open(schema_path, 'r', encoding='utf-8') as f:
        schema = json.load(f)
    
    validator = jsonschema.Draft7Validator(schema)
    errors = list(validator.iter_errors(data))
    if errors:
        print(f"Validation failed with {len(errors)} errors:")
        for err in errors:
            print(f"  - {err.json_path}: {err.message}")
        return False
    print("Validation passed!")
    return True


def main():
    script_dir = Path(__file__).parent
    project_root = script_dir.parent
    
    print("Building taxonomy...")
    taxonomy, taxonomy_map = build_taxonomy()
    
    print("Building questions...")
    questions, provenance, groups, source_id = build_questions(taxonomy_map)
    
    print("Building source...")
    source = build_source(source_id)
    
    output = {
        "taxonomy": taxonomy,
        "question_groups": groups,
        "questions": questions,
        "provenance": provenance,
        "sources": [source],
        "reports": [],
        "attempts": [],
        "generated_exams": []
    }
    
    output_path = project_root / "data" / "questions.json"
    output_path.write_text(json.dumps(output, ensure_ascii=False, indent=2), encoding='utf-8')
    print(f"Written to {output_path}")
    
    print(f"Stats:")
    print(f"  Taxonomy nodes: {len(taxonomy)}")
    print(f"  Question groups: {len(groups)}")
    print(f"  Questions: {len(questions)}")
    print(f"  Provenance records: {len(provenance)}")
    print(f"  Sources: 1")
    
    # Count by type
    type_counts = {}
    for q in questions:
        t = q["question_type"]
        type_counts[t] = type_counts.get(t, 0) + 1
    print(f"  By type: {type_counts}")
    
    # Validate
    schema_path = project_root / "schemas" / "question.schema.json"
    if schema_path.exists():
        print("\nValidating against schema...")
        validate_output(output, schema_path)
    
    # Also create a simplified version for frontend demo
    demo_questions = []
    for q in questions:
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
    
    demo_path = project_root / "data" / "questions_demo.json"
    demo_path.write_text(json.dumps(demo_questions, ensure_ascii=False, indent=2), encoding='utf-8')
    print(f"\nDemo version written to {demo_path}")


if __name__ == "__main__":
    main()