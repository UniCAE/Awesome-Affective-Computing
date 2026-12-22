# Datasets, benchmarks and study designs

[Literature](README.md#index) · [Survey guide](SURVEY.md) · [Structured data](data/benchmarks.json)

These 67 entries follow Appendix B of the survey. Choose the unit you want to study, then check whose judgment supplies the reference. The final column suggests a comparison for a new study. For replication, follow the original split and scoring rules.

Names link to papers. Section numbers show where the survey cites the papers in that row. **Data** can lead to an application or a project’s access instructions. Some rows describe experiments with participants and have no downloadable dataset. For tasks involving people, consult the original study’s consent and reuse conditions.

<a name="groups"></a>

## Find a task

- [Expression and temporal change](#group-1) · 6
- [Sentiment and attributed opinion](#group-2) · 5
- [Conversation and attributed causes](#group-3) · 8
- [Responses to images and music](#group-4) · 5
- [Physiological observations and personal reports](#group-5) · 4
- [Conflicting evidence and open descriptions](#group-6) · 5
- [Stories, visual content and musical expression](#group-7) · 7
- [Speech, motion and listener behavior](#group-8) · 7
- [Support and coordinated replies](#group-9) · 5
- [Spoken empathy and behavior](#group-10) · 4
- [Turn management and participation](#group-11) · 4
- [Interaction studies and feedback](#group-12) · 7

<a name="group-1"></a>

## Expression and temporal change

| Resource or study | Sampling unit | Reference or condition | Suggested comparison |
| :-- | :-- | :-- | :-- |
| <a name="study-x66"></a>**[eNTERFACE'05](https://doi.org/10.1109/ICDEW.2006.145)**<br>[§3.1](README.md#sec-3-1) | Elicited audiovisual display | Emotion specified by the eliciting situation | Test transfer to a new performer. |
| <a name="study-x11"></a>**[IEMOCAP](https://doi.org/10.1007/s10579-008-9076-6)**<br>[Data](https://sail.usc.edu/iemocap/)<br>[§2.1](README.md#sec-2-1) · [§3.1](README.md#sec-3-1) | Turn in an acted exchange | Categorical and dimensional judgments | Separate scripted from improvised turns. |
| <a name="study-x13"></a>**[CREMA-D](https://doi.org/10.1109/TAFFC.2014.2336244)**<br>[Data](https://github.com/CheyneyComputerScience/CREMA-D)<br>[§2.1](README.md#sec-2-1) · [§2.2](README.md#sec-2-2) · [§3.1](README.md#sec-3-1) | One performance of a sentence | Observers given voice, face or both | Pair the conditions within each performance. |
| <a name="study-nu02"></a>**[MAFW](https://doi.org/10.1145/3503161.3548190)**<br>[Data](https://github.com/MAFW-database/MAFW)<br>[§2.1](README.md#sec-2-1) · [§3.1](README.md#sec-3-1) | Audiovisual clip | Single or compound labels and descriptions | Score recognition of each component of a blend. |
| <a name="study-nu04"></a>**[Aff-Wild2](https://doi.org/10.1109/cvprw63382.2024.00461)**<br>[Project](https://affective-behavior-analysis-in-the-wild.github.io/6th/)<br>[§3.1](README.md#sec-3-1) | Labeled frames of video | Facial actions, expressions or continuous affect | Report coverage for each annotation track. |
| <a name="study-x12"></a>**[RECOLA](https://doi.org/10.1109/FG.2013.6553805)**<br>[Data](https://recola.human-ist.ch/download.html)<br>[§3.1](README.md#sec-3-1) | Interval of a remote collaboration | Observers' continuous ratings of the partners | Estimate annotation delay on training sessions. |

[↑ All groups](#groups) · [Literature](README.md#index)

<a name="group-2"></a>

## Sentiment and attributed opinion

| Resource or study | Sampling unit | Reference or condition | Suggested comparison |
| :-- | :-- | :-- | :-- |
| <a name="study-u002"></a>**[CMU-MOSI](https://doi.org/10.1109/MIS.2016.94)**<br>[Code](https://github.com/CMU-MultiComp-Lab/CMU-MultimodalSDK) · [Data](https://github.com/CMU-MultiComp-Lab/CMU-MultimodalSDK/tree/main/mmsdk/mmdatasdk/dataset/standard_datasets/CMU_MOSI)<br>[§3.2](README.md#sec-3-2) | Opinion segment in a video | Intensity of the expressed sentiment | Group segments by speaker before splitting. |
| <a name="study-x18"></a>**[CMU-MOSEI](https://aclanthology.org/P18-1208/)**<br>[Code](https://github.com/CMU-MultiComp-Lab/CMU-MultimodalSDK) · [Data](https://github.com/CMU-MultiComp-Lab/CMU-MultimodalSDK/tree/main/mmsdk/mmdatasdk/dataset/standard_datasets/CMU_MOSEI)<br>[§3.2](README.md#sec-3-2) | Segment of an online monologue | Sentiment and emotions for the same segment | Compare targets on shared speakers and clips. |
| <a name="study-x19"></a>**[CH-SIMS](https://aclanthology.org/2020.acl-main.343/)**<br>[Code](https://github.com/thuiar/MMSA) · [Project](https://thuiar.github.io/publication/chsims/)<br>[§2.2](README.md#sec-2-2) · [§2.3](README.md#sec-2-3) · [§3.2](README.md#sec-3-2) | Chinese video segment | Separate text, audio, visual and joint ratings | Stratify by disagreement among the single channels. |
| <a name="study-x21"></a>**[DiaASQ](https://aclanthology.org/2023.findings-acl.849/)**<br>[Code](https://github.com/unikcc/DiaASQ) · [Data](https://github.com/unikcc/DiaASQ#diaasq-data) · [Project](https://diaasq-page.pages.dev/)<br>[§2.1](README.md#sec-2-1) · [§3.2](README.md#sec-3-2) | Linked mentions in text dialogue | Target, aspect, opinion expression and polarity | Score links within and across turns separately. |
| <a name="study-x22"></a>**[PanoSent](https://doi.org/10.1145/3664647.3680705)**<br>[Code](https://github.com/PanoSent/PanoSent) · [Project](https://panosent.github.io/)<br>[§2.1](README.md#sec-2-1) · [§3.2](README.md#sec-3-2) | Opinion in multimodal conversation | Holder, rationale and other opinion elements | Track revisions by the same holder and target. |

[↑ All groups](#groups) · [Literature](README.md#index)

<a name="group-3"></a>

## Conversation and attributed causes

| Resource or study | Sampling unit | Reference or condition | Suggested comparison |
| :-- | :-- | :-- | :-- |
| <a name="study-x16"></a>**[MELD](https://aclanthology.org/P19-1050/)**<br>[Code](https://github.com/declare-lab/MELD) · [Data](https://huggingface.co/datasets/declare-lab/MELD) · [Project](https://affective-meld.github.io/)<br>[§3.3](README.md#sec-3-3) | Turn in multiparty television dialogue | Speaker, emotion and sentiment | Keep all turns of a conversation together. |
| <a name="study-x17"></a>**[M³ED](https://aclanthology.org/2022.acl-long.391/)**<br>[Data](https://github.com/AIM3-RUC/RUCM3ED)<br>[§3.2](README.md#sec-3-2) · [§3.3](README.md#sec-3-3) | Turn in a dyadic exchange | Emotion labels including blends | Compare single and multiple assignments. |
| <a name="study-x20"></a>**[EmotionTalk](https://aclanthology.org/2026.findings-acl.440/)**<br>[Code](https://github.com/NKU-HLT/EmotionTalk) · [Data](https://huggingface.co/datasets/BAAI/Emotiontalk)<br>[§3.2](README.md#sec-3-2) · [§3.3](README.md#sec-3-3) | Spoken contribution to an exchange | Emotion ratings and descriptions of delivery | Test style descriptions within an emotion class. |
| <a name="study-x61"></a>**[AkaCE](https://aclanthology.org/2025.findings-acl.510/)**<br>[§3.3](README.md#sec-3-3) · [§7.2](README.md#sec-7-2) | Akan film utterance and its words | Emotion and word prominence | Align emphasis to words before pooling a turn. |
| <a name="study-u051"></a>**[ECF](https://doi.org/10.1109/TAFFC.2022.3226559)**<br>[Code](https://github.com/NUSTM/MECPE) · [Data](https://huggingface.co/datasets/NUSTM/ECF)<br>[§3.3](README.md#sec-3-3) | Emotion and cause utterances | Link between two positions in dialogue | Compare complete and prefix-only access. |
| <a name="study-x23"></a>**[SemEval 2024 Task 3](https://aclanthology.org/2024.semeval-1.277/)**<br>[Data](https://huggingface.co/datasets/NUSTM/ECF) · [Project](https://github.com/NUSTM/SemEval-2024_ECAC)<br>[§2.1](README.md#sec-2-1) · [§3.3](README.md#sec-3-3) | Emotion linked to an event | Cause span in text or utterance in audiovisual input | Report each localization rule separately. |
| <a name="study-nx14"></a>**[EmoSign](https://arxiv.org/abs/2505.17090)**<br>[Data](https://huggingface.co/datasets/catfang/emosign) · [Project](https://cathy-fang.com/emosign-website/)<br>[§3.3](README.md#sec-3-3) · [§4.5](README.md#sec-4-5) | Signed video | Signers' emotion judgments and descriptions of the cues | Compare explanations with signers' accounts. |
| <a name="study-nx15"></a>**[eJSL Dialog](https://arxiv.org/abs/2605.23328v2)**<br>[§3.3](README.md#sec-3-3) | Exchange in sign language | Emotion in the current signed utterance | Preserve dialogue boundaries when splitting. |

[↑ All groups](#groups) · [Literature](README.md#index)

<a name="group-4"></a>

## Responses to images and music

| Resource or study | Sampling unit | Reference or condition | Suggested comparison |
| :-- | :-- | :-- | :-- |
| <a name="study-x54"></a>**[ArtEmis](https://openaccess.thecvf.com/content/CVPR2021/html/Achlioptas_ArtEmis_Affective_Language_for_Visual_Art_CVPR_2021_paper.html)**<br>[Code](https://github.com/optas/artemis) · [Data](https://github.com/optas/artemis#dataset)<br>[§2.1](README.md#sec-2-1) · [§3.4](README.md#sec-3-4) · [§4.1](README.md#sec-4-1) | Viewer and artwork | Evoked emotion and viewer's explanation | Retain differing accounts of the same artwork. |
| <a name="study-u077"></a>**[Affection](https://openaccess.thecvf.com/content/CVPR2023/papers/Achlioptas_Affection_Learning_Affective_Explanations_for_Real-World_Visual_Data_CVPR_2023_paper.pdf)**<br>[Code](https://github.com/affectivetools/eeai) · [Project](https://affective-explanations.org/)<br>[§3.4](README.md#sec-3-4) · [§4.1](README.md#sec-4-1) | Viewer and photograph | Affective explanation of an everyday scene | Check transfer between photographs and art. |
| <a name="study-nu13"></a>**[Music and lyrics](https://aclanthology.org/L12-1425/)**<br>[§3.4](README.md#sec-3-4) | Lyric line aligned to music | Emotion annotation at the level of a line | Keep adjacent lines of a song together. |
| <a name="study-nu14"></a>**[DEAM](https://doi.org/10.1371/journal.pone.0173392)**<br>[Data](https://cvml.unige.ch/databases/DEAM/)<br>[§3.4](README.md#sec-3-4) | Time interval in a musical excerpt | Valence and arousal trajectories | Compare change over time and mean affect per track. |
| <a name="study-u079"></a>**[MuVi](https://arxiv.org/abs/2202.10453)**<br>[§3.4](README.md#sec-3-4) | Presentation of a music video | Responses to sound, silent video or both | Match source videos across conditions. |

[↑ All groups](#groups) · [Literature](README.md#index)

<a name="group-5"></a>

## Physiological observations and personal reports

| Resource or study | Sampling unit | Reference or condition | Suggested comparison |
| :-- | :-- | :-- | :-- |
| <a name="study-x15"></a>**[DEAP](https://doi.org/10.1109/T-AFFC.2011.15)**<br>[§3.5](README.md#sec-3-5) | Person viewing a music video | Brain and peripheral signals with viewer ratings | Hold out people and videos in separate tests. |
| <a name="study-nu15"></a>**[DREAMER](https://doi.org/10.1109/JBHI.2017.2688239)**<br>[Data](https://zenodo.org/records/546113)<br>[§3.5](README.md#sec-3-5) | Person viewing a stimulus | Brain and cardiac signals with subsequent ratings | Keep windows from each trial in one partition. |
| <a name="study-x14"></a>**[AMIGOS](https://doi.org/10.1109/TAFFC.2018.2884461)**<br>[§3.5](README.md#sec-3-5) | Individual or group viewing session | Participant and observer assessments | Compare reports within the same viewing condition. |
| <a name="study-nx17"></a>**[PhysioToM](https://arxiv.org/abs/2612.19234)**<br>[§3.5](README.md#sec-3-5) | Person viewing one stimulus | Self-report for the person, elicitation condition for the trial | Compare different viewers of the same material. |

[↑ All groups](#groups) · [Literature](README.md#index)

<a name="group-6"></a>

## Conflicting evidence and open descriptions

| Resource or study | Sampling unit | Reference or condition | Suggested comparison |
| :-- | :-- | :-- | :-- |
| <a name="study-x30"></a>**[MissMAC-Bench](https://aclanthology.org/2026.findings-emnlp.978/)**<br>[§3.7](README.md#sec-3-7) | Sample with missing channels | Fixed or random removal of available inputs | Pair each masked sample with its complete version. |
| <a name="study-x63"></a>**[LISTEN](https://aclanthology.org/2026.eacl-long.274/)**<br>[Code](https://github.com/DeliJingyiC/LISTEN) · [Data](https://huggingface.co/datasets/VibeCheck1/LISTEN_full) · [Project](https://delijingyic.github.io/LISTEN-website/)<br>[§3.7](README.md#sec-3-7) | Utterance with divergent cues | Words and vocal delivery suggest different readings | Track which channel each answer follows. |
| <a name="study-x69"></a>**[MUStARD](https://aclanthology.org/P19-1455/)**<br>[Code](https://github.com/soujanyaporia/MUStARD) · [Data](https://huggingface.co/datasets/MichiganNLP/MUStARD)<br>[§3.7](README.md#sec-3-7) | Remark in dialogue | Sarcasm judgment with access to prior turns | Compare the same remark with and without history. |
| <a name="study-x29"></a>**[MER-Caption](https://proceedings.mlr.press/v267/lian25a.html)**<br>[Code](https://github.com/zeroQiaoba/AffectGPT/tree/master/AffectGPT) · [Data](https://huggingface.co/datasets/MERChallenge/MER2025) · [Model](https://huggingface.co/MERChallenge/AffectGPT)<br>[§2.3](README.md#sec-2-3) · [§3.8](README.md#sec-3-8) | Audiovisual clip | Model-assisted descriptions and a filtered collection | Compare the retained and discarded cases. |
| <a name="study-x38"></a>**[MER 2026](https://doi.org/10.1145/3767308.3838604)**<br>[Code](https://github.com/zeroQiaoba/MERTools) · [Data](https://huggingface.co/datasets/MERChallenge/MER2026) · [Project](https://zeroqiaoba.github.io/MER-Challenge/)<br>[§3.8](README.md#sec-3-8) | Challenge item | Fine-grained labels or human preferences over descriptions | Separate label accuracy from preferred phrasing. |

[↑ All groups](#groups) · [Literature](README.md#index)

<a name="group-7"></a>

## Stories, visual content and musical expression

| Resource or study | Sampling unit | Reference or condition | Suggested comparison |
| :-- | :-- | :-- | :-- |
| <a name="study-g001"></a>**[SentiCap](https://doi.org/10.1609/aaai.v30i1.10475)** · [SF-LSTM](https://openaccess.thecvf.com/content_ECCV_2018/html/Tianlang_Chen_Factual_or_Emotional_ECCV_2018_paper.html)<br>[Data](https://users.cecs.anu.edu.au/~u4534172/senticap.html)<br>[§4.1](README.md#sec-4-1) · [§4.2](README.md#sec-4-2) | Image and captions | Positive or negative descriptions | Average over images within each polarity. |
| <a name="study-g002"></a>**[Image Narrative](https://doi.org/10.1145/3487553.3524649)**<br>[§4.1](README.md#sec-4-1) · [§4.2](README.md#sec-4-2) | Story and visual sequence | Ordered emotions used to guide a story | Score the order of changes as well as the ending. |
| <a name="study-g013"></a>**[EmoVid](https://doi.org/10.1609/aaai.v40i10.37813)**<br>[Project](https://zane-zyqiu.github.io/EmoVid/)<br>[§4.2](README.md#sec-4-2) | Clip or animation | Captions, emotion labels and visual attributes | Test transfer across types of visual material. |
| <a name="study-g018"></a>**[EMOPIA](https://zenodo.org/records/5624519)**<br>[Code](https://github.com/annahung31/EMOPIA) · [Data](https://zenodo.org/record/5090631) · [Project](https://annahung31.github.io/EMOPIA/)<br>[§4.2](README.md#sec-4-2) · [§4.3](README.md#sec-4-3) | Piano clip and transcription | Quadrant of perceived valence and arousal | Rate musical quality independently of quadrant. |
| <a name="study-g024"></a>**[AImoclips](https://arxiv.org/abs/2509.00813)**<br>[Data](https://doi.org/10.5281/zenodo.23219643) · [Project](https://github.com/HunRotation/AImoclips)<br>[§4.3](README.md#sec-4-3) | Generated music excerpt | Listener ratings and norms for prompt words | Compare generators on matched emotion words. |
| <a name="study-ng09"></a>**[SymMV](https://openaccess.thecvf.com/content/ICCV2023/html/Zhuo_Video_Background_Music_Generation_Dataset_Method_and_Evaluation_ICCV_2023_paper.html)**<br>[Code](https://github.com/zhuole1025/SymMV)<br>[§4.3](README.md#sec-4-3) | Video and symbolic music | Musical structure accompanying the scene | Measure timing and harmonic fit separately. |
| <a name="study-g021"></a>**[MuVi-Sync](https://doi.org/10.1016/j.eswa.2024.123640)**<br>[Code](https://github.com/AMAAI-Lab/Video2Music) · [Data](https://zenodo.org/records/10057093) · [Project](https://amaai-lab.github.io/Video2Music/) · [Demo](https://huggingface.co/spaces/amaai-lab/video2music)<br>[§4.2](README.md#sec-4-2) · [§4.3](README.md#sec-4-3) | Scene and accompaniment | Video features aligned to musical material | Compare changes in note density at scene changes. |

[↑ All groups](#groups) · [Literature](README.md#index)

<a name="group-8"></a>

## Speech, motion and listener behavior

| Resource or study | Sampling unit | Reference or condition | Suggested comparison |
| :-- | :-- | :-- | :-- |
| <a name="study-x26"></a>**[ESD](https://doi.org/10.1016/j.specom.2021.11.006)**<br>[Data](https://hltsingapore.github.io/ESD/download.html) · [Project](https://github.com/HLTSingapore/Emotional-Speech-Data)<br>[§2.3](README.md#sec-2-3) · [§4.4](README.md#sec-4-4) · [§4.7](README.md#sec-4-7) | Renditions of a sentence | Different emotional readings within a language | Fix speaker and words when varying delivery. |
| <a name="study-g038"></a>**[ESD-plus](https://doi.org/10.24963/ijcai.2026/652)**<br>[§4.4](README.md#sec-4-4) | Graded speech example | Intensity within an emotion category | Test ordering within each category. |
| <a name="study-x25"></a>**[MEAD](https://doi.org/10.1007/978-3-030-58589-1_42)**<br>[Data](https://github.com/uniBruce/Mead)<br>[§2.3](README.md#sec-2-3) · [§4.5](README.md#sec-4-5) | Views of one performance | Actor, emotion, intensity and camera view | Group views of the same take before splitting. |
| <a name="study-x57"></a>**[EmoAva](https://aclanthology.org/2025.emnlp-main.1374/)**<br>[Code](https://github.com/walkermitty/emoava) · [Project](https://walkermitty.github.io/EmoAva/)<br>[§2.3](README.md#sec-2-3) · [§4.5](README.md#sec-4-5) | Text and facial motion | Three-dimensional expression sequence | Compare several samples for the same text. |
| <a name="study-g058"></a>**[BEAT](https://doi.org/10.1007/978-3-031-20071-7_36)**<br>[Project](https://pantomatrix.github.io/BEAT/)<br>[§4.5](README.md#sec-4-5) | Synchronized speech and movement | Body and facial motion accompanying words | Separate speaker transfer from language transfer. |
| <a name="study-g069"></a>**[ListenerX](https://doi.org/10.1609/aaai.v40i8.37567)**<br>[§4.6](README.md#sec-4-6) | Listener in a multi-turn exchange | Descriptions and intensity of the reaction | Examine continuity at turn boundaries. |
| <a name="study-g070"></a>**[MARS](https://doi.org/10.1145/3746027.3762244)**<br>[Code](https://github.com/reactmultimodalchallenge/baseline_react2025) · [Project](https://sites.google.com/view/react2025)<br>[§4.5](README.md#sec-4-5) · [§4.6](README.md#sec-4-6) · [§4.7](README.md#sec-4-7) | Prompted interaction | Recorded listener behavior under REACT protocols | Vary access to future speaker behavior. |

[↑ All groups](#groups) · [Literature](README.md#index)

<a name="group-9"></a>

## Support and coordinated replies

| Resource or study | Sampling unit | Reference or condition | Suggested comparison |
| :-- | :-- | :-- | :-- |
| <a name="study-x48"></a>**[EmpatheticDialogues](https://aclanthology.org/P19-1534/)**<br>[Code](https://github.com/facebookresearch/EmpatheticDialogues) · [Data](https://dl.fbaipublicfiles.com/parlai/empatheticdialogues/empatheticdialogues.tar.gz)<br>[§4.7](README.md#sec-4-7) · [§5.1](README.md#sec-5-1) | Narrated situation and exchange | Written reply to another person's experience | Hold out complete situations. |
| <a name="study-x49"></a>**[ESConv](https://aclanthology.org/2021.acl-long.269/)**<br>[Code](https://github.com/thu-coai/Emotional-Support-Conversation) · [Data](https://github.com/thu-coai/Emotional-Support-Conversation#data)<br>[§2.3](README.md#sec-2-3) · [§4.7](README.md#sec-4-7) · [§5.1](README.md#sec-5-1) | Supporter's turn | Strategy associated with the written response | Track successive choices by one supporter. |
| <a name="study-x45"></a>**[MESC](https://doi.org/10.1109/TMM.2025.3604951)**<br>[Code](https://github.com/chuyq/MESC)<br>[§4.7](README.md#sec-4-7) · [§5.1](README.md#sec-5-1) | Exchange from a drama | Audiovisual context, strategy and reply | Score strategy selection and wording separately. |
| <a name="study-s029"></a>**[MESC-FT](https://arxiv.org/abs/2610.20051)**<br>[§5.1](README.md#sec-5-1) | Support example drawn from MESC | Additional reasoning examples | Track overlap with the underlying scenes. |
| <a name="study-x44"></a>**[AvaMERG](https://doi.org/10.1145/3696410.3714739)**<br>[Code](https://github.com/AvaMERG/AvaMERG-Pipeline) · [Data](https://huggingface.co/datasets/ZhangHanXD/AvaMERG) · [Project](https://avamerg.github.io/)<br>[§2.3](README.md#sec-2-3) · [§4.7](README.md#sec-4-7) · [§5.1](README.md#sec-5-1) | Performed dialogue | Content, voice and facial delivery of the response | Change delivery while holding reply text fixed. |

[↑ All groups](#groups) · [Literature](README.md#index)

<a name="group-10"></a>

## Spoken empathy and behavior

| Resource or study | Sampling unit | Reference or condition | Suggested comparison |
| :-- | :-- | :-- | :-- |
| <a name="study-ns11"></a>**[Behavior-SD](https://aclanthology.org/2025.naacl-long.484/)**<br>[Code](https://github.com/yhytoto12/Behavior-SD) · [Data](https://huggingface.co/datasets/yhytoto12/behavior-sd) · [Project](https://yhytoto12.github.io/Behavior-SD/)<br>[§5.3](README.md#sec-5-3) | Synthesized conversation | Annotations of interruptions and fillers | Test transfer to human recordings. |
| <a name="study-x32"></a>**[AEQ-Bench](https://aclanthology.org/2026.findings-acl.1813/)**<br>[Data](https://huggingface.co/datasets/gracehuggingface/AEQ-Bench)<br>[§4.7](README.md#sec-4-7) · [§5.3](README.md#sec-5-3) | Prompt or recorded response | Tasks for producing and judging empathy | Evaluate both roles on matched topics. |
| <a name="study-x33"></a>**[BAEmpEval](https://aclanthology.org/2026.findings-aacl.121/)**<br>[§4.7](README.md#sec-4-7) · [§5.3](README.md#sec-5-3) | Pair of spoken contributions | Separate dimensions of wording and vocal delivery | Report results by speech source and dimension. |
| <a name="study-x40"></a>**[HumDial-EIBench](https://arxiv.org/abs/2604.11594)**<br>[§3.7](README.md#sec-3-7) · [§4.7](README.md#sec-4-7) | Recorded human dialogue | Model judgments of text and listener ratings of voice | Distinguish the judges when comparing outputs. |

[↑ All groups](#groups) · [Literature](README.md#index)

<a name="group-11"></a>

## Turn management and participation

| Resource or study | Sampling unit | Reference or condition | Suggested comparison |
| :-- | :-- | :-- | :-- |
| <a name="study-s051"></a>**[Duplex Cue](https://arxiv.org/abs/2609.13117)**<br>[§6.1](README.md#sec-6-1) | Overlap within a turn | Continue, adapt or yield | Report each response by type of overlap. |
| <a name="study-ns21"></a>**[Addressee recognition](https://aclanthology.org/2025.iwsds-1.36/)**<br>[§6.2](README.md#sec-6-2) | Turn in a three-person discussion | Specific addressee or no designated recipient | Check accuracy on directed turns alone. |
| <a name="study-s017"></a>**[Duplex-MPE](https://arxiv.org/html/2609.31948v2)**<br>[§6.2](README.md#sec-6-2) | Group request | Explicit and implicit versions of a scenario | Pair versions before aggregating decisions. |
| <a name="study-x35"></a>**[RESCUE-Bench](https://aclanthology.org/2026.findings-aacl.76/)**<br>[Code](https://github.com/Tomsawyerhu/RESCUE-bench) · [Data](https://huggingface.co/datasets/tomhu/relation_therapy)<br>[§6.2](README.md#sec-6-2) · [§7.3](README.md#sec-7-3) | Couple or family exchange | Emotions and directed viewpoints | Score directed relations separately from states. |

[↑ All groups](#groups) · [Literature](README.md#index)

<a name="group-12"></a>

## Interaction studies and feedback

| Resource or study | Sampling unit | Reference or condition | Suggested comparison |
| :-- | :-- | :-- | :-- |
| <a name="study-s021"></a>**[AffectLoop](https://arxiv.org/html/2608.16686v1)**<br>[§2.2](README.md#sec-2-2) · [§6.3](README.md#sec-6-3) · [§6.4](README.md#sec-6-4) | Person interacting with a robot | Participant ratings and subsequent behavior | Group repeated turns by participant. |
| <a name="study-s067"></a>**[MindMelody](https://arxiv.org/abs/2605.01235)**<br>[§6.3](README.md#sec-6-3) · [§6.4](README.md#sec-6-4) · [§7.1](README.md#sec-7-1) | Listening episode | Brain activity used to update musical output | Collect an independent rating from the listener. |
| <a name="study-x36"></a>**[ARIA](https://aclanthology.org/2026.findings-emnlp.814/)**<br>[§4.7](README.md#sec-4-7) · [§6.4](README.md#sec-6-4) · [§7.1](README.md#sec-7-1) | Human reply and later reaction | Preference inferred from vocal and facial changes | Quantify exclusions due to cue disagreement. |
| <a name="study-x34"></a>**[EmoHarbor](https://aclanthology.org/2026.acl-long.53/)**<br>[Code](https://github.com/kaedeharakazuha678/EmoHarbor-25)<br>[§6.4](README.md#sec-6-4) | Simulated exchange | User profile and ratings of personalized support | Hold out profiles across simulated sessions. |
| <a name="study-x46"></a>**[PAIR](https://arxiv.org/abs/2610.07523)**<br>[§6.4](README.md#sec-6-4) · [§7.1](README.md#sec-7-1) | Repeated conversation | Participant's report of perceived understanding | Estimate change within each participant. |
| <a name="study-nx19"></a>**[Voice repair](https://doi.org/10.1145/3449101)**<br>[§6.1](README.md#sec-6-1) | Task with a voice assistant | Mistake and attempted correction varied independently | Include unnecessary corrections. |
| <a name="study-nx22"></a>**[MemCtrl](https://arxiv.org/abs/2612.16892)**<br>[Code](https://github.com/ethz-spylab/memctrl) · [Data](https://github.com/ethz-spylab/memctrl/tree/main/data)<br>[§6.4](README.md#sec-6-4) | Instruction about a memory | Retention, removal or temporary restriction | Check behavior after the restriction expires. |

[↑ All groups](#groups) · [Literature](README.md#index)
