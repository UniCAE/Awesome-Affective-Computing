# Cross-Modal Affective Computing from Understanding and Generation to Interaction: A Comprehensive Survey

**[Hao Fei](https://haofei.vip/research/)** · [UniCAE research series](https://unicae.github.io/) · Working manuscript, v2 · 2026-12-21

[All papers](README.md#index) · [Study guide](BENCHMARKS.md) · [Offline explorer](index.html) · [BibTeX by section](BIBLIOGRAPHY.md)

This guide follows the draft’s section numbers. The research series links to the public projects. The working PDF is separate from this collection.

## One sentence, three research problems

In both recordings the architect says “That went well.” The first ends with an unqualified success. In the second, the team succeeds but the architect has more work to do. The words make sense in both recordings. The pause and the listener’s response distinguish the two situations.

<p align="center"><img src="assets/figures/opening.png" width="810" alt="Two deliveries of one sentence, with examples of interpretation, animation and action"></p>

| Question | Information to preserve | Where to look |
| :-- | :-- | :-- |
| What did the speaker approve of? | The holder, object and scope of the opinion | [§3.2 Multimodal sentiment and opinion extraction](README.md#sec-3-2) |
| How should a portrait deliver the line? | The pause, facial movement and identity of the speaker | [§4.5 Facial animation and whole-body motion](README.md#sec-4-5) |
| Should the system offer help? | Evidence for a strategy and the recipient’s preferences | [§5.1 Multimodal empathetic dialogue and emotional support](README.md#sec-5-1) |
| Who should hear a reply? | The current addressee and the audience | [§6.2 Participation in multiparty conversations](README.md#sec-6-2) |

<a name="timeline"></a>

## Research timeline

<p align="center"><img src="assets/figures/history.png" width="810" alt="Selected developments in perception, synthesis and interaction from the 1990s onward"></p>

The examples below trace changes in what an experiment asks a model to do. Years refer to the versions cited in the survey.

| Year | Study | What to look for |
| :-- | :-- | :-- |
| 1995 | [Affective computing](https://hd.media.mit.edu/tech-reports/TR-321.pdf) | How feelings enter the design of computing systems. |
| 1998 | [Audiovisual recognition](https://doi.org/10.1109/mmsp.1998.738917) | How a voice and a face supply complementary evidence. |
| 2003 | [Kismet](https://doi.org/10.1016/s1071-5819(03)00018-1) | How a robot’s display shapes an exchange. |
| 2004 | [Speaking styles](https://www.isca-archive.org/speechprosody_2004/tachibana04_speechprosody.html) | How to interpolate between different speaking styles. |
| 2008 | [IEMOCAP](https://doi.org/10.1007/s10579-008-9076-6) | How acted encounters yield several judgments for one turn. |
| 2014 | [SimSensei](https://doi.org/10.65109/mxiv3169) | How a virtual interviewer responds to behavior. |
| 2016 | [SentiCap](https://doi.org/10.1609/aaai.v30i1.10475) | How to choose when a caption expresses sentiment. |
| 2017 | [Tensor Fusion Network](https://aclanthology.org/D17-1115/) | How products of features encode cross-modal interactions. |
| 2018 | [Global style tokens](https://proceedings.mlr.press/v80/wang18h) | How a reference voice controls synthesis. |
| 2019 | [Multimodal Transformer](https://aclanthology.org/P19-1656/) | How attention relates signals with different sampling rates. |
| 2020 | [MEAD](https://doi.org/10.1007/978-3-030-58589-1_42) | How a facial performance varies across emotions, intensities and views. |
| 2021 | [ArtEmis](https://openaccess.thecvf.com/content/CVPR2021/html/Achlioptas_ArtEmis_Affective_Language_for_Visual_Art_CVPR_2021_paper.html) | How a viewer explains an emotional response to art. |
| 2022 | [Learning to Listen](https://doi.org/10.1109/cvpr52688.2022.01975) | How a speaker’s performance can elicit multiple appropriate reactions. |
| 2023 | [DiaASQ](https://aclanthology.org/2023.findings-acl.849/) | How opinions are linked across turns in a dialogue. |
| 2024 | [PanoSent](https://doi.org/10.1145/3664647.3680705) | How an opinion, its holder and its grounds enter the same record. |
| 2025 | [AvaMERG](https://doi.org/10.1145/3696410.3714739) | How speech, language and an avatar convey a reply. |
| 2026 | [RESCUE-Bench](https://aclanthology.org/2026.findings-aacl.76/) | How the intended recipient changes a support decision. |

## Six ways through the literature

### Recognize conflicting cues

Keep the words fixed and ask which judgment would change with the delivery.

[§3.1 Audiovisual expression and continuous affect](README.md#sec-3-1) → [§3.7 Missing and conflicting signals](README.md#sec-3-7) → [§3.8 Multimodal language models for affective reasoning](README.md#sec-3-8)

- [CREMA-D: Crowd-Sourced Emotional Multimodal Actors Dataset](https://doi.org/10.1109/TAFFC.2014.2336244)
- [Do Audio LLMs Really LISTEN, or Just Transcribe? Measuring Lexical vs. Acoustic Emotion Cues Reliance](https://aclanthology.org/2026.eacl-long.274/)
- [EmoMM: Benchmarking and Steering MLLM for Multimodal Emotion Recognition under Conflict and Missingness](https://aclanthology.org/2026.findings-acl.1018/)

### Score a scene

Distinguish the mood of the score from the timing of a musical change.

[§3.4 Affective responses to art, photographs and music](README.md#sec-3-4) → [§4.2 Emotional image and video generation](README.md#sec-4-2) → [§4.3 Musical expression and video scoring](README.md#sec-4-3)

- [Predicting emotion from music videos: exploring the relative contribution of visual and auditory information to affective responses](https://arxiv.org/abs/2202.10453)
- [Video2Music: Suitable music generation from videos using an Affective Multimodal Transformer model](https://doi.org/10.1016/j.eswa.2024.123640)
- [Video Soundtrack Generation by Aligning Emotions and Temporal Boundaries](https://doi.org/10.1109/tmm.2026.3701535)

### Animate a conversation

Compare the constraints on a speaking face with the range of plausible listener reactions.

[§4.5 Facial animation and whole-body motion](README.md#sec-4-5) → [§4.6 Listener reactions in conversation](README.md#sec-4-6) → [§6.1 Real-time listening and conversational repair](README.md#sec-6-1)

- [MEAD: A Large-Scale Audio-Visual Dataset for Emotional Talking-Face Generation](https://doi.org/10.1007/978-3-030-58589-1_42)
- [Learning to Listen: Modeling Non-Deterministic Dyadic Facial Motion](https://doi.org/10.1109/cvpr52688.2022.01975)
- [REACT 2025: the Third Multiple Appropriate Facial Reaction Generation Challenge](https://doi.org/10.1145/3746027.3762244)

### Build a supportive avatar

Identify the support strategy before judging how voice and face deliver the response.

[§4.7 Empathetic replies across language, voice and avatars](README.md#sec-4-7) → [§5.1 Multimodal empathetic dialogue and emotional support](README.md#sec-5-1) → [§5.2 Joint learning across affective tasks](README.md#sec-5-2)

- [Towards Emotional Support Dialog Systems](https://aclanthology.org/2021.acl-long.269/)
- [Towards Multimodal Emotional Support Conversation Systems](https://doi.org/10.1109/TMM.2025.3604951)
- [Towards Multimodal Empathetic Response Generation: A Rich Text-Speech-Vision Avatar-based Benchmark](https://doi.org/10.1145/3696410.3714739)

### Handle missing signals

Compare the same available channels before and after reconstruction.

[§3.6 Fusion and representation learning](README.md#sec-3-6) → [§3.7 Missing and conflicting signals](README.md#sec-3-7) → [§5.4 Generative methods for affective understanding](README.md#sec-5-4)

- [Missing Modality Imagination Network for Emotion Recognition with Uncertain Missing Modalities](https://aclanthology.org/2021.acl-long.203/)
- [Exploiting modality-invariant feature for robust multimodal emotion recognition with missing modalities](https://doi.org/10.1109/icassp49357.2023.10095836)
- [MissMAC-Bench: Building Solid Benchmark for Missing Modality Issue in Robust Multimodal Affective Computing](https://aclanthology.org/2026.findings-emnlp.978/)

### Evaluate an assistant in a group

Decide whether to speak, whom to address and which participant should evaluate the exchange.

[§6.2 Participation in multiparty conversations](README.md#sec-6-2) → [§6.4 Learning from reactions across turns and sessions](README.md#sec-6-4) → [§7.3 Participation in groups](README.md#sec-7-3)

- [An LLM Benchmark for Addressee Recognition in Multi-modal Multi-party Dialogue](https://aclanthology.org/2025.iwsds-1.36/)
- [Duplex-MPE: Benchmarking Multi-Party Interaction in Full-Duplex Dialogue](https://arxiv.org/html/2609.31948v2)
- [RESCUE-BENCH: Towards Relation-Aware Multi-Party Emotional Support Conversation Systems](https://aclanthology.org/2026.findings-aacl.76/)

## UniCAE research projects

The series connects structured opinions, emotional speech and facial behavior with systems that respond to another person.

| Project | Focus | Materials |
| :-- | :-- | :-- |
| [DiaASQ](https://aclanthology.org/2023.findings-acl.849/) | Opinions in dialogue | [Code](https://github.com/unikcc/DiaASQ) · [Data](https://github.com/unikcc/DiaASQ#diaasq-data) · [Project](https://diaasq-page.pages.dev/) |
| [PanoSent](https://doi.org/10.1145/3664647.3680705) | Conversational sentiment and rationales | [Code](https://github.com/PanoSent/PanoSent) · [Project](https://panosent.github.io/) · [Challenge](https://panosent.github.io/MM25-challenge/) |
| [EmpathyEar](https://aclanthology.org/2024.acl-demos.7/) | Avatar-based empathetic dialogue | [Code](https://github.com/scofield7419/EmpathyEar) |
| [AvaMERG](https://doi.org/10.1145/3696410.3714739) | Text, speech and visual responses | [Code](https://github.com/AvaMERG/AvaMERG-Pipeline) · [Data](https://huggingface.co/datasets/ZhangHanXD/AvaMERG) · [Project](https://avamerg.github.io/) · [Challenge](https://avamerg.github.io/MM25-challenge/) |
| [EmoAva](https://aclanthology.org/2025.emnlp-main.1374/) | Expressions generated from text | [Code](https://github.com/walkermitty/emoava) · [Project](https://walkermitty.github.io/EmoAva/) |

## How the collection is organized

The 30 numbered topics match the subsections of Chapters 2–7. Together they contain 460 paper placements. A paper can contribute to more than one question. The [background list](README.md#intro) keeps works that appear only outside those subsections. The explorer and BibTeX file contain 357 unique records.

Some studies use one channel to isolate a mechanism, such as the choice of a support strategy in text. The guide places them beside multimodal systems that use the same mechanism. Section membership indicates where a study is discussed, not a claim about its input modalities.

The publication label follows the version in the bibliography. An additional arXiv link points to an author version that may differ from the publication. Sampling units and comparisons in the [study guide](BENCHMARKS.md) help readers judge whether two reported results are comparable.

The illustrated scenes are fictional examples from the survey. The scene artwork was generated with an OpenAI image model via Oxford Lagrange. Labels and diagrams were typeset separately. The examples do not depict research participants.

[Return to the collection](README.md#top)
