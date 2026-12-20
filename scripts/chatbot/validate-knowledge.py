#!/usr/bin/env python3
import json, sys
from pathlib import Path
p = Path(__file__).resolve().parents[2] / "chatbot/data/knowledge.json"
root = p.resolve().parents[2]
data = json.loads(p.read_text(encoding="utf-8"))
assert data.get("schema_version") == 1
assert isinstance(data.get("documents"), list)
ids = [item.get("id") for item in data["documents"]]
assert len(ids) == len(set(ids)), "Duplicate knowledge IDs"
for item in data["documents"]:
    assert item.get("content", "").strip(), f"Empty content: {item.get('id')}"
    assert item.get("source", {}).get("url"), f"Missing source URL: {item.get('id')}"
    source_file = item.get("source", {}).get("file")
    assert source_file and (root / source_file).is_file(), f"Missing source file: {source_file}"
assert not any(
    item.get("source", {}).get("file") in {"velkomstbrev/index.html", "noeglebrikker/index.html"}
    for item in data["documents"]
), "Chatbot knowledge contains a source page that no longer exists"
key_pages = [
    item for item in data["documents"]
    if item.get("source", {}).get("file") == "noegler/index.html"
]
assert key_pages and all(item.get("category") == "noeglebrikker" for item in key_pages), \
    "Nøglekort/nøglebrikssiden mangler eller har forkert chatbotkategori"
# Regressionstest: Husordenens punkt 6 skal være et selvstændigt, præcist kildeafsnit.
husdyr = [item for item in data["documents"] if item.get("source", {}).get("file") == "Husorden.pdf" and item.get("section") == 6]
assert len(husdyr) == 1, "Husordenens punkt 6 mangler eller findes flere gange"
assert husdyr[0].get("page") == 1, "Husordenens punkt 6 skal pege på side 1"
assert husdyr[0].get("content", "").strip() == "6. Det er ikke tilladt at holde husdyr.", "Husordenens punkt 6 er ikke isoleret korrekt"
# Nattero skal findes i husordenens punkt 7, så svaret ikke overser den sene aften.
stoej = [item for item in data["documents"] if item.get("source", {}).get("file") == "Husorden.pdf" and item.get("section") == 7]
assert len(stoej) == 1 and "nattero" in stoej[0].get("content", "").lower(), "Husordenens punkt 7 mangler omtalen af nattero"
# Parkeringssiden skal opdeles i korte emner uden kontaktformularens felter.
parking = [item for item in data["documents"] if item.get("source", {}).get("file") == "parkering/index.html"]
parking_topics = {item.get("topic") for item in parking}
assert {"overview", "waitlist", "enforcement"}.issubset(parking_topics), "Parkeringssiden mangler emneopdelte afsnit"
for item in parking:
    content = item.get("content", "").lower()
    assert not any(noise in content for noise in ["adresse *", "e-mail *", "besked (valgfrit)", "send henvendelse"]), "Kontaktformular blev indekseret som chatbotviden"
print(f"Vidensdatabase OK: {len(ids)} afsnit. Husdyr, nattero og parkering er kontrolleret.")
if data.get("warnings"):
    print(f"Advarsler: {len(data['warnings'])}")

# Automatisk læring må kun pege på eksisterende, officielle kildeafsnit.
rules_path = p.resolve().parents[1] / "config/response-rules.json"
rules = json.loads(rules_path.read_text(encoding="utf-8"))
assert rules.get("schema_version") == 1
assert isinstance(rules.get("rules"), list)
known_ids = {item.get("id") for item in data["documents"]}
seen_questions = set()
for rule in rules["rules"]:
    question = rule.get("question", "").strip()
    assert question, "Tomt spørgsmål i response-rules.json"
    normalized = " ".join(question.lower().split())
    assert normalized not in seen_questions, f"Duplicate response rule: {question}"
    seen_questions.add(normalized)
    assert rule.get("document_id") in known_ids, f"Ukendt kilde i response rule: {question}"
    assert rule.get("source_url"), f"Mangler kilde-URL i response rule: {question}"
    assert int(rule.get("answer_word_count", 0)) <= 120, f"For langt godkendt svar: {question}"
vedtaegter_secs = [
    item for item in data["documents"]
    if item.get("source", {}).get("file") == "Vedtægter.docx" and item.get("section") is not None
]
assert len(vedtaegter_secs) >= 25, "Vedtægter.docx mangler paragraf-opdelte afsnit (§)"
print(f"Automatiske svarregler OK: {len(rules['rules'])} godkendte spørgsmål.")
