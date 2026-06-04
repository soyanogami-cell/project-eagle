import json, re

path = "frontend/src/data/courses/jlpt_n3/listening_quick_response_custom.js"
with open(path, "r", encoding="utf-8") as f:
    text = f.read()

data_block = re.search(r"export const listeningQuickResponseData = (\[.*?\]);", text, re.DOTALL).group(1)
data_block = re.sub(r',\s*\]', ']', data_block)
data = json.loads(data_block)

en_explanations = {
    "n3_listen_quick_custom_001": "This is a response to a request. Option 1 is correct. Option 2 contradicts by refusing with 'No' but giving permission. Option 3 is a logical contradiction, affirming with 'Yes' but giving an opposite command to turn it off.",
    "n3_listen_quick_custom_002": "This is a response to an invitation. Agreeing with 'Sounds good' makes Option 2 correct. Option 1 contradicts by saying 'Yes' but 'I won't go'. Option 3 contradicts by saying 'Yes' but using a past tense.",
    "n3_listen_quick_custom_003": "This is a response to an offer of help. Expressing gratitude and accepting makes Option 3 correct. Option 1 is a contradiction because the speaker says they will carry it themselves despite answering 'Yes'. Option 2 has a tense mismatch.",
    "n3_listen_quick_custom_004": "This is a response confirming the status of a task. Option 1 correctly states the task is finished. Option 2 contradicts by saying 'Yes' but 'I will make it tomorrow'. Option 3 incorrectly uses honorifics, implying the boss made it.",
    "n3_listen_quick_custom_005": "This is an apology for a mistake. Option 3 correctly apologizes and offers to fix it. Option 1 contradicts by saying 'Yes' but denying the mistake. Option 2 contradicts by saying 'No' but commanding the other person to fix it.",
    "n3_listen_quick_custom_006": "This is a response to a consultation. Suggesting to wait makes Option 1 correct. Option 2 contradicts by saying 'No' but 'Later is better'. Option 3 is contextually impossible, saying 'Yes' but demanding the guests drink quickly.",
    "n3_listen_quick_custom_007": "This relates to asking for permission. Option 3 cleanly grants permission. Option 1 incorrectly uses the past tense for an accidental action. Option 2 incorrectly uses hearsay ('I heard they will use it').",
    "n3_listen_quick_custom_008": "This is a response to an offer to carry something. Gratefully accepting makes Option 1 correct. Option 2 contradicts by saying 'Yes' but 'I will carry it'. Option 3 uses strange honorifics and commands the subordinate.",
    "n3_listen_quick_custom_009": "This response tells someone what to do with a key. Option 2 properly provides instructions to return it. Option 1 is unnatural because it repeats the question. Option 3 inappropriately answers an open question with 'No'.",
    "n3_listen_quick_custom_010": "This is a response to surprising news. Agreeing and expressing surprise makes Option 2 correct. Option 1 contradicts by saying 'Yeah' but 'He said he won't quit'. Option 3 is an inappropriate command to quit.",
    "n3_listen_quick_custom_011": "This is an agreement with a complaint about the rain. Option 1 naturally agrees and hopes for clear weather. Option 2 affirms but contradicts the fact that it is raining. Option 3 completely denies the obvious rainy weather.",
    "n3_listen_quick_custom_012": "This is an agreement about a difficult test. Option 3 is a natural response indicating lack of time. Option 1 answers 'No' but says 'It was difficult', creating a contradiction. Option 2 affirms but says 'It wasn't difficult at all', which is a contradiction.",
    "n3_listen_quick_custom_013": "This is a response asking for a window seat. Option 1 politely asks to wait while they check. Option 2 uses a homophone trap, confusing 'empty' with 'open'. Option 3 contradicts by saying 'No' but 'I haven't sat yet'.",
    "n3_listen_quick_custom_014": "This is a response to an instruction about medicine. Option 2 confirms understanding. Option 1 incorrectly uses the past tense for a future action. Option 3 contradicts by answering 'No' but stating they already finished eating.",
    "n3_listen_quick_custom_015": "This is an apology in response to a warning from a station attendant. Option 1 correctly apologizes. Option 2 incorrectly uses 'Yes' but asks the attendant to step back. Option 3 incorrectly answers 'Yes' but references stepping OUTSIDE the yellow line.",
    "n3_listen_quick_custom_016": "This is a reaction to hearsay about a scheduled trip. Expressing jealousy makes Option 2 correct. Option 1 contradicts the premise by asking why they aren't going. Option 3 incorrectly uses the past tense for a future trip.",
    "n3_listen_quick_custom_017": "This provides advice regarding a complaint of fatigue. Recommending rest makes Option 1 correct. Option 2 is an impossible and unnatural command not to get tired. Option 3 awkwardly uses hearsay to deny the speaker's own feelings.",
    "n3_listen_quick_custom_018": "This is an agreement based on an observation. Option 2 naturally agrees and expresses desire to try it. Option 1 contradicts the obvious line of people. Option 3 asserts the food is delicious as a fact before even trying it.",
    "n3_listen_quick_custom_019": "This is a humble response to gratitude. Option 2 politely states it was a learning experience for them too. Option 1 misunderstands who was helped. Option 3 gets the direction of the favor backwards (using '-te kureta').",
    "n3_listen_quick_custom_020": "This is a polite acceptance of a souvenir. Option 1 properly accepts it using humble language. Option 2 incorrectly applies the honorific 'meshiagaru' (for others) to oneself. Option 3 unnaturally repeats the offer.",
    "n3_listen_quick_custom_021": "This responds to a request to line up chairs. Option 2 correctly states the task just finished. Option 1 contradicts by saying 'No' and giving a command to line them up. Option 3 contradicts by saying 'Yes' but choosing not to line them up.",
    "n3_listen_quick_custom_022": "This is a response to a conditional question about the rain. Suggesting an alternative plan makes Option 2 correct. Option 1 mismatches with the past tense. Option 3 gives an impossible command for the rain to stop.",
    "n3_listen_quick_custom_023": "This responds to someone pointing out a dropped item. Thanking them makes Option 1 correct. Option 2 reverses the roles, as if the other person dropped it. Option 3 logically breaks down by asking 'Haven't I dropped it?'.",
    "n3_listen_quick_custom_024": "This responds to a request to pass on a message. Agreeing makes Option 2 correct. Option 1 contradicts by saying 'Yes' but 'he has no plans to return'. Option 3 contradicts by saying 'No' and 'please call back'.",
    "n3_listen_quick_custom_025": "This is a response forgiving an apology. Telling them not to worry makes Option 2 correct. Option 1 denies the torn book despite the apology. Option 3 illogically praises them for reading it cleanly despite it being torn.",
    "n3_listen_quick_custom_026": "This is an acknowledgement of a forgotten item. Option 1 politely apologizes and accepts it. Option 2 promises not to forget it in the future, missing the current point. Option 3 commands the person to go ahead and forget it.",
    "n3_listen_quick_custom_027": "This is a gentle refusal of an invitation. Option 1 correctly gives a reason for declining. Option 2 contradicts by agreeing with 'Yes' but refusing. Option 3 uses an incorrect past tense for a future invitation.",
    "n3_listen_quick_custom_028": "This answers 'how' to use a machine. Option 2 correctly explains the process. Option 1 answers a 'How' question with a location 'Where'. Option 3 is unnatural as it responds to an open question with a Yes/No question.",
    "n3_listen_quick_custom_029": "This answers a final confirmation of an order. Option 2 properly confirms 'that is everything'. Option 1 affirms but contradicts by saying 'that is not everything'. Option 3 contradicts by saying 'No' yet confirming 'that is fine'.",
    "n3_listen_quick_custom_030": "This is a polite refusal from a boss. Option 2 properly declines with a reason. Option 1 is a logical failure, saying 'Since I have no time, let's go'. Option 3 simply parrots the invitation back.",
    "n3_listen_quick_custom_031": "This responds to a request to leave work early due to illness. Option 1 compassionately grants permission. Option 2 says 'Yes' but commands them NOT to go home. Option 3 says 'Yes' but illogically shifts the subject to themselves.",
    "n3_listen_quick_custom_032": "This is a response to a warning not to step on a box. Option 2 properly apologizes and agrees. Option 1 affirms 'Yes' but contradicts by saying 'I will step on it'. Option 3 says 'No' but commands them not to step down.",
    "n3_listen_quick_custom_033": "This is a response to the cancellation of a task. Option 1 properly acknowledges stopping the task. Option 2 contradicts by saying 'No' but agreeing 'you don't have to'. Option 3 says 'Yes' but contradicts by insisting on doing it quickly.",
    "n3_listen_quick_custom_034": "This is a response to being offered a seat. Thanking the person makes Option 2 correct. Option 1 incorrectly commands the person offering to sit instead. Option 3 contradicts by saying 'No' but proceeding to sit.",
    "n3_listen_quick_custom_035": "This acknowledges a dropped item found by an attendant. Option 1 correctly claims it and thanks them. Option 2 illogically asks the attendant to try dropping it. Option 3 forcefully claims it does not belong to the attendant.",
    "n3_listen_quick_custom_036": "This is an excuse refusing an invitation. Option 1 naturally declines due to errands. Option 2 contradicts by saying 'Yes' but 'I cannot go either'. Option 3 talks in the third-person despite being the one invited.",
    "n3_listen_quick_custom_037": "This corrects a scheduling misunderstanding. Option 2 correctly points out the real time. Option 1 affirms 'Yes' but randomly commands to change it to 3 PM. Option 3 affirms 'Yes' but contradicts by stating 'It is not from 3 PM'.",
    "n3_listen_quick_custom_038": "This accepts a recommendation to rest. Option 2 naturally accepts. Option 1 incorrectly mirrors the face complexion comment back at the speaker. Option 3 contradicts by saying 'No' but 'I will lie down'.",
    "n3_listen_quick_custom_039": "This accepts advice about the weather. Option 1 agrees and expresses thanks. Option 2 says 'Yes' but contradicts by saying 'It is better not to bring one'. Option 3 says 'No' but contradicts by stating 'I will bring a jacket'.",
    "n3_listen_quick_custom_040": "This answers an implied question about choosing a drink. Option 1 explicitly chooses coffee. Option 2 incorrectly applies past tense 'came with'. Option 3 contradicts by ordering the lunch set again.",
    "n3_listen_quick_custom_041": "This responds to being scolded for being late. Option 1 sensibly apologizes and gives a reason. Option 2 contradicts by swapping perspectives to say 'No, I won't wait 30 minutes'. Option 3 affirms but bizarrely talks like a third party.",
    "n3_listen_quick_custom_042": "This is a response to a request to borrow money. Option 2 successfully agrees with a repayment condition. Option 1 awkwardly thanks them for a meal. Option 3 contradicts by saying 'Yes' but absolutely refusing.",
    "n3_listen_quick_custom_043": "This is a response to a colleague finishing a report. Option 1 offers support. Option 2 affirms but contradicts by saying 'because it is not finished'. Option 3 says 'No' and illogically commands them to finish it quickly.",
    "n3_listen_quick_custom_044": "This is a response to an outside call asking for the boss. Option 2 properly uses humble language 'Yamada'. Option 1 incorrectly uses an honorific title 'Section Chief' for an in-group member. Option 3 strangely denies being Yamada.",
    "n3_listen_quick_custom_045": "This answers a choice between two options. Option 2 explicitly chooses coffee. Options 1 and 3 echo the question choices rather than making a decision.",
    "n3_listen_quick_custom_046": "This responds to an inquiry about a dress code. Option 2 clarifies that casual clothes are fine. Option 1 contradicts by saying 'No' but 'A suit is better'. Option 3 contradicts by saying 'Yes' but 'Please do not wear a suit'.",
    "n3_listen_quick_custom_047": "This responds to gratitude for setting aside time. Option 2 properly replies 'the pleasure is mine'. Option 1 incorrectly demands time despite already having received it. Option 3 says 'Yes' but speaks from the perspective of receiving time.",
    "n3_listen_quick_custom_048": "This handles a request to repeat information. Option 2 politely accepts to explain again. Option 1 says 'Yes' but contradicts by saying 'I will never tell you'. Option 3 says 'No' but commands them to repeat it anyway.",
    "n3_listen_quick_custom_049": "This is a response to a suggestion to head home. Option 2 agrees and says goodbye. Option 1 contradicts by stating 'we finally arrived'. Option 3 contradicts by saying 'No' but 'I will go home soon'.",
    "n3_listen_quick_custom_050": "This is a response to an offer of food. Option 1 gratefully accepts. Option 2 incorrectly states a future habit of not buying cake. Option 3 contradicts by saying 'Yes' but 'Let's not eat'.",
    "n3_listen_quick_custom_051": "This is a boss responding to a report from a subordinate. Option 1 properly acknowledges it with thanks. Option 2 makes no sense as the boss denies being the boss. Option 3 incorrectly uses future honorifics for an action already done.",
    "n3_listen_quick_custom_052": "This answers someone asking for a name again. Option 2 smoothly introduces the name. Option 1 is extremely rude, focusing on the literal verb 'said'. Option 3 parrots the question back.",
    "n3_listen_quick_custom_053": "This handles being asked to refrain from taking photos. Option 1 correctly apologizes and stops. Option 2 purposefully misunderstands 'refrain' as 'without holding back'. Option 3 echoes the reprimand back to the staff.",
    "n3_listen_quick_custom_054": "This is a response about future graduation plans. Option 2 properly states intention to work in Japan. Option 1 incorrectly avoids discussing the future by focusing on past graduation. Option 3 contradicts by stating 'No' but 'I plan to return'.",
    "n3_listen_quick_custom_055": "This confirms whether a large volume of copying is needed. Option 1 confirms and asks for help. Option 2 says 'Yes' but contradicts by saying 'it will absolutely not be finished'. Option 3 uses past tense to answer a question about the future.",
    "n3_listen_quick_custom_056": "This is the standard response to someone leaving the office early. Option 2 'Otsukaresama' is the only culturally appropriate response in business Japanese here. The others belong to meals or illness.",
    "n3_listen_quick_custom_057": "This answers a conditional question 'what if it rains'. Option 2 suggests cancelling if it rains. Option 1 incorrectly confirms it already rained in the past. Option 3 illogically claims it will never rain.",
    "n3_listen_quick_custom_058": "This is a humble response to a compliment. Option 1 properly shows humility. Option 2 is arrogant and echoes the compliment back. Option 3 makes no sense in context.",
    "n3_listen_quick_custom_059": "This responds to a complaint about a lack of contact. Option 1 naturally apologizes and gives an excuse. Option 2 reverses the perspectives, incorrectly claiming the speaker was the one lacking contact. Option 3 echoes the question.",
    "n3_listen_quick_custom_060": "This answers an order confirmation. Option 1 proceeds with the order. Option 2 strangely parrots the clerk's greeting. Option 3 contradicts by saying 'No' yet confirming 'that is fine'."
}

for item in data:
    item_id = item["id"]
    if item_id in en_explanations:
        item["explanation"] = en_explanations[item_id]

new_text = "export const listeningQuickResponseData = [\n"
for item in data:
    new_text += f"    {json.dumps(item, ensure_ascii=False)},\n"
new_text += "];\n"

with open(path, "w", encoding="utf-8") as f:
    f.write(new_text)

print("Explanations converted to English.")
