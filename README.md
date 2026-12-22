<a name="top"></a>

<p align="center"><a href="https://unicae.github.io/"><img width="100%" src="assets/cover.svg" alt="UniCAE · Cross-Modal Affective Computing"></a></p>

<h1 align="center">Awesome Cross-Modal Affective Computing</h1>

<p align="center">
  Companion to <a href="SURVEY.md"><strong>Cross-Modal Affective Computing from Understanding and Generation to Interaction: A Comprehensive Survey</strong></a><br>
  <a href="https://haofei.vip/research/">Hao Fei</a> &nbsp;·&nbsp; <a href="https://unicae.github.io/">UniCAE research series</a>
</p>

<p align="center">
  <a href="https://unicae.github.io/"><img src="assets/nav/home.svg" height="31" alt="UniCAE"></a>
  <a href="SURVEY.md"><img src="assets/nav/survey.svg" height="31" alt="Survey guide"></a>
  <a href="#explorer"><img src="assets/nav/search.svg" height="31" alt="Explorer"></a>
  <a href="BENCHMARKS.md"><img src="assets/nav/data.svg" height="31" alt="Benchmarks"></a>
  <a href="data/references.bib"><img src="assets/nav/bib.svg" height="31" alt="BibTeX"></a>
  <a href="CONTRIBUTING.md"><img src="assets/nav/add.svg" height="31" alt="Contribute"></a>
</p>

<p align="center"><strong>357 works</strong> &nbsp;·&nbsp; 30 survey topics &nbsp;·&nbsp; 140 code entries &nbsp;·&nbsp; 67 datasets, benchmarks and study designs</p>

*“That went well.”* An architect welcomes the approval of a proposal, then pauses when he learns that his own design needs another revision. An analyst wants to identify the object of his praise. An animator needs to preserve the hesitation. A conversational assistant needs to decide whether to ask about it in front of the team.

This collection follows those decisions across language, speech, images, music, faces, body motion and physiology. It covers the studies behind the [survey](SURVEY.md), with links to research materials where available.

**2026-12-21 · Survey v2.** [Topics](#index) · [Reading routes](#routes) · [Timeline](SURVEY.md#timeline) · [Study guide](BENCHMARKS.md) · [BibTeX by section](BIBLIOGRAPHY.md) · [Citation](#citation)

<a name="index"></a>

## Browse by survey section

<p align="center">
  <a href="#sec-2"><img src="assets/nav/2.svg" width="246" alt="§2 Foundations · 51 works"></a>
  <a href="#sec-3"><img src="assets/nav/3.svg" width="246" alt="§3 Understanding · 123 works"></a>
  <a href="#sec-4"><img src="assets/nav/4.svg" width="246" alt="§4 Generation · 123 works"></a>
  <br>
  <a href="#sec-5"><img src="assets/nav/5.svg" width="246" alt="§5 Unified systems · 56 works"></a>
  <a href="#sec-6"><img src="assets/nav/6.svg" width="246" alt="§6 Interaction · 47 works"></a>
  <a href="#sec-7"><img src="assets/nav/7.svg" width="246" alt="§7 Future directions · 15 works"></a>
</p>

| Chapter | Topics |
| :-- | :-- |
| [**Foundations**](#sec-2) | [§2.1 Constructs](#sec-2-1) · [§2.2 Channel boundaries](#sec-2-2) · [§2.3 Research traditions](#sec-2-3) |
| [**Understanding**](#sec-3) | [§3.1 Audiovisual expression and continuous affect](#sec-3-1) · [§3.2 Multimodal sentiment and opinion extraction](#sec-3-2) · [§3.3 Conversational emotion and cause extraction](#sec-3-3) · [§3.4 Affective responses to art, photographs and music](#sec-3-4) · [§3.5 Physiological signals and subjective experience](#sec-3-5) · [§3.6 Fusion and representation learning](#sec-3-6) · [§3.7 Missing and conflicting signals](#sec-3-7) · [§3.8 Multimodal language models for affective reasoning](#sec-3-8) |
| [**Generation**](#sec-4) | [§4.1 Affective captioning and visual storytelling](#sec-4-1) · [§4.2 Emotional image and video generation](#sec-4-2) · [§4.3 Musical expression and video scoring](#sec-4-3) · [§4.4 Expressive speech synthesis and dubbing](#sec-4-4) · [§4.5 Facial animation and whole-body motion](#sec-4-5) · [§4.6 Listener reactions in conversation](#sec-4-6) · [§4.7 Empathetic replies across language, voice and avatars](#sec-4-7) |
| [**Unified systems**](#sec-5) | [§5.1 Multimodal empathetic dialogue and emotional support](#sec-5-1) · [§5.2 Joint learning across affective tasks](#sec-5-2) · [§5.3 Speech and multimodal foundation models for affective dialogue](#sec-5-3) · [§5.4 Generative methods for affective understanding](#sec-5-4) |
| [**Interaction**](#sec-6) | [§6.1 Real-time listening and conversational repair](#sec-6-1) · [§6.2 Participation in multiparty conversations](#sec-6-2) · [§6.3 Embodied interaction and physical context](#sec-6-3) · [§6.4 Learning from reactions across turns and sessions](#sec-6-4) |
| [**Future directions**](#sec-7) | [§7.1 Revising an interpretation](#sec-7-1) · [§7.2 Multilingual and accessible expression](#sec-7-2) · [§7.3 Participation in groups](#sec-7-3) · [§7.4 Longer-term consequences](#sec-7-4) |

**[Background reading](#intro)** includes the 7 works cited only in the introduction or appendices. A paper appears under every subsection that cites it. Chapter totals count each work once per chapter. Links marked **Related background** are editorial suggestions outside those counts.

<a name="routes"></a>

## Reading routes

| Start with a task | Follow the survey | Compare these works |
| :-- | :-- | :-- |
| Recognize conflicting cues | [§3.1](#sec-3-1) → [§3.7](#sec-3-7) → [§3.8](#sec-3-8) | [CREMA-D](https://doi.org/10.1109/TAFFC.2014.2336244) · [LISTEN](https://aclanthology.org/2026.eacl-long.274/) · [EmoMM](https://aclanthology.org/2026.findings-acl.1018/) |
| Score a scene | [§3.4](#sec-3-4) → [§4.2](#sec-4-2) → [§4.3](#sec-4-3) | [MuVi](https://arxiv.org/abs/2202.10453) · [Video2Music](https://doi.org/10.1016/j.eswa.2024.123640) · [EMSYNC](https://doi.org/10.1109/tmm.2026.3701535) |
| Animate a conversation | [§4.5](#sec-4-5) → [§4.6](#sec-4-6) → [§6.1](#sec-6-1) | [MEAD](https://doi.org/10.1007/978-3-030-58589-1_42) · [Learning to Listen](https://doi.org/10.1109/cvpr52688.2022.01975) · [REACT 2025](https://doi.org/10.1145/3746027.3762244) |
| Build a supportive avatar | [§4.7](#sec-4-7) → [§5.1](#sec-5-1) → [§5.2](#sec-5-2) | [ESConv](https://aclanthology.org/2021.acl-long.269/) · [MESC](https://doi.org/10.1109/TMM.2025.3604951) · [AvaMERG](https://doi.org/10.1145/3696410.3714739) |
| Handle missing signals | [§3.6](#sec-3-6) → [§3.7](#sec-3-7) → [§5.4](#sec-5-4) | [MMIN](https://aclanthology.org/2021.acl-long.203/) · [IF-MMIN](https://doi.org/10.1109/icassp49357.2023.10095836) · [MissMAC-Bench](https://aclanthology.org/2026.findings-emnlp.978/) |
| Evaluate an assistant in a group | [§6.2](#sec-6-2) → [§6.4](#sec-6-4) → [§7.3](#sec-7-3) | [Addressee recognition](https://aclanthology.org/2025.iwsds-1.36/) · [Duplex-MPE](https://arxiv.org/html/2609.31948v2) · [RESCUE-BENCH](https://aclanthology.org/2026.findings-aacl.76/) |

<a name="explorer"></a>

## Search and export

**[Offline explorer](index.html)** · On GitHub, open this file and choose **Download raw file**, then open the saved HTML in your browser. It includes the full index and BibTeX. Search by title, author, model, venue or citation number. Filter by section, year and available materials. Export the results or a selection of papers. Try **#21** for AvaMERG and open **Study guide** on its card to see what the benchmark measures.

<details><summary>Preview the explorer at §5.1</summary>

<p align="center"><a href="index.html"><img width="100%" src="assets/explorer.png" alt="The offline explorer with the 23 papers on multimodal empathetic dialogue and emotional support"></a></p>

</details>

[All references](data/references.bib) · [Citation numbers and pages](data/catalog.tsv) · [Paper metadata](data/papers.json) · [Resource guide](BENCHMARKS.md) · [Add a paper or fix a link](CONTRIBUTING.md)

Entries below are ordered by year, then title. The title opens the paper. There are supplementary materials for 184 works, with 140 code, 64 data, 55 project, 21 model and 28 demo links. An **arXiv** link beside a published title opens an author version. Some datasets require a research agreement. A missing link means the collection has no verified entry for it yet.

<a name="intro"></a>

## Background reading

[BibTeX · 7 works](data/by-section/background.bib)

- `Sensors 2026` [Affective Computing Approaches in Child–Robot Interaction: A Systematic Review and Taxonomy](https://doi.org/10.3390/s26185721) · Related [§6.3](#sec-6-3)
- `Knowledge-Based Systems 2026` [Affective computing in the era of large language models: A survey from the NLP perspective](https://doi.org/10.1016/j.knosys.2026.115411) · Related [§2.3](#sec-2-3)
- `PLOS ONE 2026` [Empathetic dialogue systems: A systematic review of methods, datasets and evaluation framework](https://doi.org/10.1371/journal.pone.0364441) · Related [§5.1](#sec-5-1)
- `Proceedings of the IEEE 2023` [Affective Game Computing: A Survey](https://doi.org/10.1109/JPROC.2023.3315689) · Related [§2.3](#sec-2-3)
- `IEEE TPAMI 2019` [Multimodal Machine Learning: A Survey and Taxonomy](https://doi.org/10.1109/TPAMI.2018.2798607) · Related [§2.2](#sec-2-2)
- `ACM TiiS 2017` [Empathy in Virtual Agents and Robots](https://doi.org/10.1145/2912150) · Related [§6.3](#sec-6-3)
- `MIT TR 1995` [Affective Computing](https://hd.media.mit.edu/tech-reports/TR-321.pdf) · Related [§2.1](#sec-2-1)

<a name="sec-2"></a>

## 2. Scope and conceptual foundations

A person can welcome a decision and still feel disappointed. The chapters that follow distinguish what the person experiences, what a recording captures and what an observer infers.

<p align="center"><img src="assets/figures/scope.png" width="810" alt="Survey overview of scope and conceptual foundations"></p>

[§2.1](#sec-2-1) · [§2.2](#sec-2-2) · [§2.3](#sec-2-3) · [BibTeX · 51 works](data/by-section/2.bib) · [All topics](#index)

<a name="sec-2-1"></a>

### 2.1 Constructs

How do emotion categories, valence and arousal, appraisals and opinions describe different aspects of the same event? · [BibTeX · 20 works](data/by-section/2.1.bib)

- `ICML 2025` [OV-MER: Towards Open-Vocabulary Multimodal Emotion Recognition](https://proceedings.mlr.press/v267/lian25b.html) · [Code](https://github.com/zeroQiaoba/AffectGPT/tree/master/OV-MER) · [Data](https://huggingface.co/datasets/MERChallenge/MER2025)
- `ACM MM 2024` [PanoSent: A Panoptic Sextuple Extraction Benchmark for Multimodal Conversational Aspect-based Sentiment Analysis](https://doi.org/10.1145/3664647.3680705) · [Code](https://github.com/PanoSent/PanoSent) · [Project](https://panosent.github.io/)
- `SemEval 2024` [SemEval-2024 Task 3: Multimodal Emotion Cause Analysis in Conversations](https://aclanthology.org/2024.semeval-1.277/) · [Data](https://huggingface.co/datasets/NUSTM/ECF) · [Project](https://github.com/NUSTM/SemEval-2024_ECAC)
- `ACL Findings 2023` [DiaASQ: A Benchmark of Conversational Aspect-based Sentiment Quadruple Analysis](https://aclanthology.org/2023.findings-acl.849/) · [Code](https://github.com/unikcc/DiaASQ) · [Data](https://github.com/unikcc/DiaASQ#diaasq-data) · [Project](https://diaasq-page.pages.dev/)
- `ACM MM 2022` [MAFW: A Large-scale, Multi-modal, Compound Affective Database for Dynamic Facial Expression Recognition in the Wild](https://doi.org/10.1145/3503161.3548190) · [Data](https://github.com/MAFW-database/MAFW)
- `CVPR 2021` [ArtEmis: Affective Language for Visual Art](https://openaccess.thecvf.com/content/CVPR2021/html/Achlioptas_ArtEmis_Affective_Language_for_Visual_Art_CVPR_2021_paper.html) · [Code](https://github.com/optas/artemis) · [Data](https://github.com/optas/artemis#dataset)
- `Biological Psychology 2021` [Odor-evoked hedonic contexts influence the discrimination of facial expressions in the human brain](https://doi.org/10.1016/j.biopsycho.2020.108005)
- `ACL 2020` [GoEmotions: A Dataset of Fine-Grained Emotions](https://aclanthology.org/2020.acl-main.372/) · [Data](https://github.com/google-research/google-research/tree/master/goemotions)
- `Psychol. Sci. Public Interest 2019` [Emotional Expressions Reconsidered: Challenges to Inferring Emotion From Human Facial Movements](https://doi.org/10.1177/1529100619832930)
- `Annual Review of Psychology 2019` [The Emotion Process: Event Appraisal and Component Differentiation](https://doi.org/10.1146/annurev-psych-122216-011854)
- `Frontiers in Psychology 2018` [Background Odors Modulate N170 ERP Component and Perception of Emotional Facial Stimuli](https://doi.org/10.3389/fpsyg.2018.01000)
- `PNAS 2017` [Self-report captures 27 distinct categories of emotion bridged by continuous gradients](https://doi.org/10.1073/pnas.1702247114)
- `Perception 2016` [Does the Kuleshov Effect Really Exist? Revisiting a Classic Film Experiment on Facial Expressions and Emotional Contexts](https://doi.org/10.1177/0301006616638595)
- `IEEE TAFFC 2014` [CREMA-D: Crowd-Sourced Emotional Multimodal Actors Dataset](https://doi.org/10.1109/TAFFC.2014.2336244) · [Data](https://github.com/CheyneyComputerScience/CREMA-D)
- `Curr. Dir. Psychol. Sci. 2009` [How Emotions Regulate Social Life: The Emotions as Social Information (EASI) Model](https://doi.org/10.1111/j.1467-8721.2009.01633.x)
- `Language Resources and Evaluation 2008` [IEMOCAP: interactive emotional dyadic motion capture database](https://doi.org/10.1007/s10579-008-9076-6) · [Data](https://sail.usc.edu/iemocap/)
- `PNAS 2005` [Rapid perceptual integration of facial expression and emotional body language](https://doi.org/10.1073/pnas.0507650102)
- `Cognition & Emotion 2000` [The perception of emotions by ear and by eye](https://doi.org/10.1080/026999300378824)
- `JPSP 1993` [Emotional suppression: Physiology, self-report, and expressive behavior](https://doi.org/10.1037/0022-3514.64.6.970)
- `JPSP 1980` [A circumplex model of affect](https://doi.org/10.1037/h0077714)

**Related background** · [Affective Computing](https://hd.media.mit.edu/tech-reports/TR-321.pdf)

**Study guide** · [IEMOCAP](BENCHMARKS.md#study-x11) · [CREMA-D](BENCHMARKS.md#study-x13) · [MAFW](BENCHMARKS.md#study-nu02) · [DiaASQ](BENCHMARKS.md#study-x21) · [PanoSent](BENCHMARKS.md#study-x22) · [SemEval 2024 Task 3](BENCHMARKS.md#study-x23) · [ArtEmis](BENCHMARKS.md#study-x54)

[↑ Chapter 2](#sec-2) · [All topics](#index)

<a name="sec-2-2"></a>

### 2.2 Channel boundaries

Which signals are available to the model at inference, and which appear only during training or evaluation? · [BibTeX · 9 works](data/by-section/2.2.bib)

- `APSIPA ASC · accepted 2026` **AffectLoop** · [Closing the Affective Loop: Multimodal Speaker-Listener Emotion-Dynamics-Aware Empathetic Social Robots](https://arxiv.org/html/2608.16686v1)
- `ICML 2025` [OV-MER: Towards Open-Vocabulary Multimodal Emotion Recognition](https://proceedings.mlr.press/v267/lian25b.html) · [Code](https://github.com/zeroQiaoba/AffectGPT/tree/master/OV-MER) · [Data](https://huggingface.co/datasets/MERChallenge/MER2025)
- `ACL Demo 2024` [EmpathyEar: An Open-source Avatar Multimodal Empathetic Chatbot](https://aclanthology.org/2024.acl-demos.7/) · [Code](https://github.com/scofield7419/EmpathyEar)
- `CVPR 2021` [Audio-Driven Emotional Video Portraits](https://doi.org/10.1109/CVPR46437.2021.01386) · [Code](https://github.com/jixinya/EVP) · [Project](https://jixinya.github.io/projects/evp/)
- `ACL-IJCNLP 2021` **MMIN** · [Missing Modality Imagination Network for Emotion Recognition with Uncertain Missing Modalities](https://aclanthology.org/2021.acl-long.203/) · [Code](https://github.com/AIM3-RUC/MMIN/tree/master)
- `ACL 2020` [CH-SIMS: A Chinese Multimodal Sentiment Analysis Dataset with Fine-grained Annotation of Modality](https://aclanthology.org/2020.acl-main.343/) · [Code](https://github.com/thuiar/MMSA) · [Project](https://thuiar.github.io/publication/chsims/)
- `ACL 2019` [Multimodal Transformer for Unaligned Multimodal Language Sequences](https://aclanthology.org/P19-1656/) · [Code](https://github.com/yaohungt/Multimodal-Transformer)
- `IEEE TAFFC 2014` [CREMA-D: Crowd-Sourced Emotional Multimodal Actors Dataset](https://doi.org/10.1109/TAFFC.2014.2336244) · [Data](https://github.com/CheyneyComputerScience/CREMA-D)
- `Language and Speech 1999` [Neuropsychological Studies of Linguistic and Affective Facial Expressions in Deaf Signers](https://doi.org/10.1177/00238309990420020801)

**Related background** · [Multimodal Machine Learning: A Survey and Taxonomy](https://doi.org/10.1109/TPAMI.2018.2798607)

**Study guide** · [CREMA-D](BENCHMARKS.md#study-x13) · [CH-SIMS](BENCHMARKS.md#study-x19) · [AffectLoop](BENCHMARKS.md#study-s021)

[↑ Chapter 2](#sec-2) · [All topics](#index)

<a name="sec-2-3"></a>

### 2.3 Research traditions

Trace three lines of work from audiovisual recognition, controllable expression and responsive agents to their present intersections. · [BibTeX · 28 works](data/by-section/2.3.bib)

- `arXiv 2026` [Resonant Minds: Closed-Loop Social Avatars with Theory of Mind](https://arxiv.org/abs/2606.05896)
- `ICML 2025` **MER-Caption · MER-UniBench** · [AffectGPT: A New Dataset, Model, and Benchmark for Emotion Understanding with Multimodal Large Language Models](https://proceedings.mlr.press/v267/lian25a.html) · [Code](https://github.com/zeroQiaoba/AffectGPT/tree/master/AffectGPT) · [Data](https://huggingface.co/datasets/MERChallenge/MER2025) · [Model](https://huggingface.co/MERChallenge/AffectGPT)
- `ICML 2025` [OV-MER: Towards Open-Vocabulary Multimodal Emotion Recognition](https://proceedings.mlr.press/v267/lian25b.html) · [Code](https://github.com/zeroQiaoba/AffectGPT/tree/master/OV-MER) · [Data](https://huggingface.co/datasets/MERChallenge/MER2025)
- `WWW 2025` **AvaMERG · Empatheia** · [Towards Multimodal Empathetic Response Generation: A Rich Text-Speech-Vision Avatar-based Benchmark](https://doi.org/10.1145/3696410.3714739) · [arXiv](https://arxiv.org/abs/2502.04976) · [Code](https://github.com/AvaMERG/AvaMERG-Pipeline) · [Data](https://huggingface.co/datasets/ZhangHanXD/AvaMERG) · [Project](https://avamerg.github.io/)
- `EMNLP 2025` **EmoAva** · [When Words Smile: Generating Diverse Emotional Facial Expressions from Text](https://aclanthology.org/2025.emnlp-main.1374/) · [Code](https://github.com/walkermitty/emoava) · [Project](https://walkermitty.github.io/EmoAva/)
- `NeurIPS 2024` [Emotion-LLaMA: Multimodal Emotion Recognition and Reasoning with Instruction Tuning](https://proceedings.neurips.cc/paper_files/paper/2024/hash/c7f43ada17acc234f568dc66da527418-Abstract-Conference.html) · [Code](https://github.com/ZebangCheng/Emotion-LLaMA) · [Project](https://zebangcheng.github.io/Emotion-LLaMA/) · [Demo](https://huggingface.co/spaces/ZebangCheng/Emotion-LLaMA)
- `CVPR 2024` **AMUSE** · [Emotional Speech-driven 3D Body Animation via Disentangled Latent Diffusion](https://doi.org/10.1109/cvpr52733.2024.00190) · [arXiv](https://arxiv.org/abs/2312.04466) · [Code](https://github.com/kiranchhatre/amuse) · [Project](https://amuse.is.tue.mpg.de/)
- `arXiv 2024` [Moshi: a speech-text foundation model for real-time dialogue](https://arxiv.org/abs/2410.00037) · [Code](https://github.com/kyutai-labs/moshi) · [Model](https://huggingface.co/collections/kyutai/moshi-v01-release-66eaeaf3302bef6bd9ad7acd)
- `SIGGRAPH 2022` [EAMM: One-Shot Emotional Talking Face via Audio-Based Emotion-Aware Motion Model](https://doi.org/10.1145/3528233.3530745) · [Code](https://github.com/jixinya/EAMM) · [Project](https://jixinya.github.io/projects/EAMM/)
- `Speech Communication 2022` [Emotional voice conversion: Theory, databases and ESD](https://doi.org/10.1016/j.specom.2021.11.006) · [Data](https://hltsingapore.github.io/ESD/download.html) · [Project](https://github.com/HLTSingapore/Emotional-Speech-Data)
- `CVPR 2021` [Audio-Driven Emotional Video Portraits](https://doi.org/10.1109/CVPR46437.2021.01386) · [Code](https://github.com/jixinya/EVP) · [Project](https://jixinya.github.io/projects/evp/)
- `ACL-IJCNLP 2021` **ESConv** · [Towards Emotional Support Dialog Systems](https://aclanthology.org/2021.acl-long.269/) · [Code](https://github.com/thu-coai/Emotional-Support-Conversation) · [Data](https://github.com/thu-coai/Emotional-Support-Conversation#data)
- `ACL 2020` [CH-SIMS: A Chinese Multimodal Sentiment Analysis Dataset with Fine-grained Annotation of Modality](https://aclanthology.org/2020.acl-main.343/) · [Code](https://github.com/thuiar/MMSA) · [Project](https://thuiar.github.io/publication/chsims/)
- `ECCV 2020` [MEAD: A Large-Scale Audio-Visual Dataset for Emotional Talking-Face Generation](https://doi.org/10.1007/978-3-030-58589-1_42) · [Data](https://github.com/uniBruce/Mead)
- `ACL 2019` [Multimodal Transformer for Unaligned Multimodal Language Sequences](https://aclanthology.org/P19-1656/) · [Code](https://github.com/yaohungt/Multimodal-Transformer)
- `ICML 2018` **GST** · [Style Tokens: Unsupervised Style Modeling, Control and Transfer in End-to-End Speech Synthesis](https://proceedings.mlr.press/v80/wang18h) · [Demo](https://google.github.io/tacotron/publications/global_style_tokens/index.html)
- `EMNLP 2017` **TFN** · [Tensor Fusion Network for Multimodal Sentiment Analysis](https://aclanthology.org/D17-1115/)
- `American Psychologist 2017` [Voice-only communication enhances empathic accuracy](https://doi.org/10.1037/amp0000147)
- `ACM Computing Surveys 2015` [A Review and Meta-Analysis of Multimodal Affect Detection Systems](https://doi.org/10.1145/2682899)
- `AAMAS 2014` [SimSensei Kiosk: A Virtual Human Interviewer for Healthcare Decision Support](https://doi.org/10.65109/mxiv3169)
- `Frontiers in Psychology 2013` [Emotion felt by the listener and expressed by the music: literature review and theoretical perspectives](https://doi.org/10.3389/fpsyg.2013.00837)
- `FG 2011` **SEMAINE** · [Come and Have an Emotional Workout with Sensitive Artificial Listeners!](https://doi.org/10.1109/fg.2011.5771472)
- `Phil. Trans. R. Soc. B 2009` [Affective loop experiences: designing for interactional embodiment](https://doi.org/10.1098/rstb.2009.0202)
- `ICMI 2004` [Analysis of emotion recognition using facial expressions, speech and multimodal information](https://doi.org/10.1145/1027933.1027968)
- `Speech Prosody 2004` [HMM-based speech synthesis with various speaking styles using model interpolation](https://www.isca-archive.org/speechprosody_2004/tachibana04_speechprosody.html)
- `Psychological Bulletin 2003` [Communication of emotions in vocal expression and music performance: Different channels, same code?](https://doi.org/10.1037/0033-2909.129.5.770)
- `IJHCS 2003` **Kismet** · [Emotion and sociable humanoid robots](https://doi.org/10.1016/s1071-5819(03)00018-1)
- `MMSP 1998` [Emotion recognition from audiovisual information](https://doi.org/10.1109/mmsp.1998.738917)

**Related background** · [Affective computing in the era of large language models: A survey from the NLP perspective](https://doi.org/10.1016/j.knosys.2026.115411) · [Affective Game Computing: A Survey](https://doi.org/10.1109/JPROC.2023.3315689)

**Study guide** · [CH-SIMS](BENCHMARKS.md#study-x19) · [MER-Caption](BENCHMARKS.md#study-x29) · [ESD](BENCHMARKS.md#study-x26) · [MEAD](BENCHMARKS.md#study-x25) · [EmoAva](BENCHMARKS.md#study-x57) · [ESConv](BENCHMARKS.md#study-x49) · [AvaMERG](BENCHMARKS.md#study-x44)

[↑ Chapter 2](#sec-2) · [All topics](#index)

<a name="sec-3"></a>

## 3. Cross-modal affective understanding

A reviewer praises a camera’s night shots but regrets missing a goal. What is the target of the praise? What could explain the regret? The first five sections distinguish prediction targets. The final three examine methods shared across them.

<p align="center"><img src="assets/figures/understanding.png" width="810" alt="Survey overview of cross-modal affective understanding"></p>

[§3.1](#sec-3-1) · [§3.2](#sec-3-2) · [§3.3](#sec-3-3) · [§3.4](#sec-3-4) · [§3.5](#sec-3-5) · [§3.6](#sec-3-6) · [§3.7](#sec-3-7) · [§3.8](#sec-3-8) · [BibTeX · 123 works](data/by-section/3.bib) · [All topics](#index)

<a name="sec-3-1"></a>

### 3.1 Audiovisual expression and continuous affect

Compare judgments of a single performance from face, voice and body with continuous ratings of a changing expression. · [BibTeX · 18 works](data/by-section/3.1.bib)

- `ACL 2026` [EmoS: A High-Fidelity Multimodal Benchmark for Fine-grained Streaming Emotional Understanding](https://aclanthology.org/2026.acl-long.1813/)
- `CVPR Workshops 2024` [MMA-DFER: MultiModal Adaptation of Unimodal Models for Dynamic Facial Expression Recognition In-the-wild](https://doi.org/10.1109/cvprw63382.2024.00470) · [Code](https://github.com/katerynaCh/MMA-DFER)
- `CVPR Workshops 2024` **Aff-Wild2 · ABAW** · [The 6th Affective Behavior Analysis In-the-wild (ABAW) Competition](https://doi.org/10.1109/cvprw63382.2024.00461) · [Project](https://affective-behavior-analysis-in-the-wild.github.io/6th/)
- `CVPR 2023` [Context De-Confounded Emotion Recognition](https://openaccess.thecvf.com/content/CVPR2023/papers/Yang_Context_De-Confounded_Emotion_Recognition_CVPR_2023_paper.pdf)
- `CVPR Workshops 2023` [Leveraging TCN and Transformer for Effective Visual-Audio Fusion in Continuous Emotion Recognition](https://doi.org/10.1109/cvprw59228.2023.00610)
- `CVPR Workshops 2022` [A Joint Cross-Attention Model for Audio-Visual Fusion in Dimensional Emotion Recognition](https://doi.org/10.1109/cvprw56347.2022.00278) · [Code](https://github.com/praveena2j/JointCrossAttentional-AV-Fusion)
- `ACM MM 2022` [MAFW: A Large-scale, Multi-modal, Compound Affective Database for Dynamic Facial Expression Recognition in the Wild](https://doi.org/10.1145/3503161.3548190) · [Data](https://github.com/MAFW-database/MAFW)
- `CVPR 2021` [iMiGUE: An Identity-Free Video Dataset for Micro-Gesture Understanding and Emotion Analysis](https://doi.org/10.1109/cvpr46437.2021.01049) · [Data](https://github.com/linuxsino/iMiGUE)
- `CVPR 2020` [EmotiCon: Context-Aware Multimodal Emotion Recognition Using Frege's Principle](https://openaccess.thecvf.com/content_CVPR_2020/papers/Mittal_EmotiCon_Context-Aware_Multimodal_Emotion_Recognition_Using_Freges_Principle_CVPR_2020_paper.pdf)
- `CVPR 2017` **EMOTIC** · [Emotion Recognition in Context](https://openaccess.thecvf.com/content_cvpr_2017/papers/Kosti_Emotion_Recognition_in_CVPR_2017_paper.pdf) · [Data](https://s3.sunai.uoc.edu/emotic/download.html) · [Project](https://s3.sunai.uoc.edu/emotic/index.html)
- `AVEC 2016` [AVEC 2016: Depression, Mood, and Emotion Recognition Workshop and Challenge](https://doi.org/10.1145/2988257.2988258)
- `IEEE TAFFC 2014` [CREMA-D: Crowd-Sourced Emotional Multimodal Actors Dataset](https://doi.org/10.1109/TAFFC.2014.2336244) · [Data](https://github.com/CheyneyComputerScience/CREMA-D)
- `FG 2013` [Introducing the RECOLA multimodal corpus of remote collaborative and affective interactions](https://doi.org/10.1109/FG.2013.6553805) · [Data](https://recola.human-ist.ch/download.html)
- `Language Resources and Evaluation 2008` [IEMOCAP: interactive emotional dyadic motion capture database](https://doi.org/10.1007/s10579-008-9076-6) · [Data](https://sail.usc.edu/iemocap/)
- `ICPR 2006` **FABO** · [A Bimodal Face and Body Gesture Database for Automatic Analysis of Human Nonverbal Affective Behavior](https://doi.org/10.1109/ICPR.2006.39)
- `ICDE Workshops 2006` [The eNTERFACE'05 Audio-Visual Emotion Database](https://doi.org/10.1109/ICDEW.2006.145)
- `ICMI 2004` [Analysis of emotion recognition using facial expressions, speech and multimodal information](https://doi.org/10.1145/1027933.1027968)
- `MMSP 1998` [Emotion recognition from audiovisual information](https://doi.org/10.1109/mmsp.1998.738917)

**Study guide** · [eNTERFACE'05](BENCHMARKS.md#study-x66) · [IEMOCAP](BENCHMARKS.md#study-x11) · [CREMA-D](BENCHMARKS.md#study-x13) · [MAFW](BENCHMARKS.md#study-nu02) · [Aff-Wild2](BENCHMARKS.md#study-nu04) · [RECOLA](BENCHMARKS.md#study-x12)

[↑ Chapter 3](#sec-3) · [All topics](#index)

<a name="sec-3-2"></a>

### 3.2 Multimodal sentiment and opinion extraction

Move from a score for a whole clip to extracting an opinion holder, a target, an aspect and the reason for the judgment. · [BibTeX · 18 works](data/by-section/3.2.bib)

- `ACL Findings 2026` [Beyond Polarity: Continuous Affect-Enhanced Multimodal Aspect-Based Sentiment Classification](https://aclanthology.org/2026.findings-acl.1979/)
- `ACL Findings 2026` [EmotionTalk: An Interactive Chinese Multimodal Emotion Dataset With Rich Annotations](https://aclanthology.org/2026.findings-acl.440/) · [Code](https://github.com/NKU-HLT/EmotionTalk) · [Data](https://huggingface.co/datasets/BAAI/Emotiontalk)
- `AACL 2026` [Explainable Multimodal Aspect-Based Sentiment Analysis with Dependency-guided Large Language Model](https://aclanthology.org/2026.aacl-long.201/)
- `ACM MM 2024` [PanoSent: A Panoptic Sextuple Extraction Benchmark for Multimodal Conversational Aspect-based Sentiment Analysis](https://doi.org/10.1145/3664647.3680705) · [Code](https://github.com/PanoSent/PanoSent) · [Project](https://panosent.github.io/)
- `ACL Findings 2023` [AoM: Detecting Aspect-oriented Information for Multimodal Aspect-Based Sentiment Analysis](https://aclanthology.org/2023.findings-acl.519/) · [Code](https://github.com/SilyRab/AoM)
- `ACL Findings 2023` [DiaASQ: A Benchmark of Conversational Aspect-based Sentiment Quadruple Analysis](https://aclanthology.org/2023.findings-acl.849/) · [Code](https://github.com/unikcc/DiaASQ) · [Data](https://github.com/unikcc/DiaASQ#diaasq-data) · [Project](https://diaasq-page.pages.dev/)
- `ACL 2022` [M3ED: Multi-modal Multi-scene Multi-label Emotional Dialogue Database](https://aclanthology.org/2022.acl-long.391/) · [Data](https://github.com/AIM3-RUC/RUCM3ED)
- `ICMI 2022` [Make Acoustic and Visual Cues Matter: CH-SIMS v2.0 Dataset and AV-Mixup Consistent Module](https://doi.org/10.1145/3536221.3556630) · [Code](https://github.com/thuiar/ch-sims-v2) · [Data](https://github.com/thuiar/ch-sims-v2#2-data-download) · [Project](https://thuiar.github.io/sims.github.io/chsims)
- `EMNLP 2022` [UniMSE: Towards Unified Multimodal Sentiment Analysis and Emotion Recognition](https://aclanthology.org/2022.emnlp-main.534/) · [Code](https://github.com/LeMei/UniMSE)
- `ACL 2022` [Vision-Language Pre-Training for Multimodal Aspect-Based Sentiment Analysis](https://aclanthology.org/2022.acl-long.152/)
- `EMNLP 2021` [Joint Multi-modal Aspect-Sentiment Analysis with Auxiliary Cross-modal Relation Detection](https://aclanthology.org/2021.emnlp-main.360/)
- `AAAI 2021` **Self-MM** · [Learning Modality-Specific Representations with Self-Supervised Multi-Task Learning for Multimodal Sentiment Analysis](https://doi.org/10.1609/aaai.v35i12.17289) · [Code](https://github.com/thuiar/Self-MM)
- `ACL 2020` [CH-SIMS: A Chinese Multimodal Sentiment Analysis Dataset with Fine-grained Annotation of Modality](https://aclanthology.org/2020.acl-main.343/) · [Code](https://github.com/thuiar/MMSA) · [Project](https://thuiar.github.io/publication/chsims/)
- `AAAI 2019` **MIMN** · [Multi-Interactive Memory Network for Aspect Based Multimodal Sentiment Analysis](https://doi.org/10.1609/aaai.v33i01.3301371)
- `ACL 2019` [Multimodal Transformer for Unaligned Multimodal Language Sequences](https://aclanthology.org/P19-1656/) · [Code](https://github.com/yaohungt/Multimodal-Transformer)
- `ACL 2018` [Multimodal Language Analysis in the Wild: CMU-MOSEI Dataset and Interpretable Dynamic Fusion Graph](https://aclanthology.org/P18-1208/) · [Code](https://github.com/CMU-MultiComp-Lab/CMU-MultimodalSDK) · [Data](https://github.com/CMU-MultiComp-Lab/CMU-MultimodalSDK/tree/main/mmsdk/mmdatasdk/dataset/standard_datasets/CMU_MOSEI)
- `IEEE Intelligent Systems 2016` **CMU-MOSI** · [Multimodal Sentiment Intensity Analysis in Videos: Facial Gestures and Verbal Messages](https://doi.org/10.1109/MIS.2016.94) · [Code](https://github.com/CMU-MultiComp-Lab/CMU-MultimodalSDK) · [Data](https://github.com/CMU-MultiComp-Lab/CMU-MultimodalSDK/tree/main/mmsdk/mmdatasdk/dataset/standard_datasets/CMU_MOSI)
- `ICMI 2011` [Towards Multimodal Sentiment Analysis: Harvesting Opinions from the Web](https://doi.org/10.1145/2070481.2070509)

**Study guide** · [CMU-MOSI](BENCHMARKS.md#study-u002) · [CMU-MOSEI](BENCHMARKS.md#study-x18) · [CH-SIMS](BENCHMARKS.md#study-x19) · [DiaASQ](BENCHMARKS.md#study-x21) · [PanoSent](BENCHMARKS.md#study-x22) · [M³ED](BENCHMARKS.md#study-x17) · [EmotionTalk](BENCHMARKS.md#study-x20)

[↑ Chapter 3](#sec-3) · [All topics](#index)

<a name="sec-3-3"></a>

### 3.3 Conversational emotion and cause extraction

Identify whose emotion changed, which earlier event might explain it and how much of the dialogue the model could see. · [BibTeX · 26 works](data/by-section/3.3.bib)

- `arXiv 2026` **eJSL Dialog** · [Emotion Recognition in Sign Language Conversation](https://arxiv.org/abs/2605.23328v2)
- `ACL Findings 2026` [EmotionTalk: An Interactive Chinese Multimodal Emotion Dataset With Rich Annotations](https://aclanthology.org/2026.findings-acl.440/) · [Code](https://github.com/NKU-HLT/EmotionTalk) · [Data](https://huggingface.co/datasets/BAAI/Emotiontalk)
- `arXiv 2026` [LongEmo: Towards Emotion Understanding and Reasoning in Long Videos](https://arxiv.org/abs/2609.40079)
- `EMNLP 2026` [UniMER: Multilingual Multimodal Emotion Recognition with Prototype-Guided Attention Pooling](https://aclanthology.org/2026.emnlp-main.1611/)
- `ACL Findings 2025` **AkaCE** · [Akan Cinematic Emotions (ACE): A Multimodal Multi-party Dataset for Emotion Recognition in Movie Dialogues](https://aclanthology.org/2025.findings-acl.510/)
- `arXiv 2025` [EmoSign: A Multimodal Dataset for Understanding Emotions in American Sign Language](https://arxiv.org/abs/2505.17090) · [Data](https://huggingface.co/datasets/catfang/emosign) · [Project](https://cathy-fang.com/emosign-website/)
- `ACM MM 2025` **MEC⁴** · [Emotion across Modalities and Cultures: Multilingual Multimodal Emotion-Cause Analysis with Memory-inspired Framework](https://doi.org/10.1145/3746027.3755655)
- `ACL Findings 2025` [M3HG: Multimodal, Multi-scale, and Multi-type Node Heterogeneous Graph for Emotion Cause Triplet Extraction in Conversations](https://aclanthology.org/2025.findings-acl.596/)
- `SemEval 2024` [SemEval-2024 Task 3: Multimodal Emotion Cause Analysis in Conversations](https://aclanthology.org/2024.semeval-1.277/) · [Data](https://huggingface.co/datasets/NUSTM/ECF) · [Project](https://github.com/NUSTM/SemEval-2024_ECAC)
- `SemEval 2024` [UWBA at SemEval-2024 Task 3: Dialogue Representation and Multimodal Fusion for Emotion Cause Analysis](https://aclanthology.org/2024.semeval-1.49/)
- `ACL Findings 2023` [AoM: Detecting Aspect-oriented Information for Multimodal Aspect-Based Sentiment Analysis](https://aclanthology.org/2023.findings-acl.519/) · [Code](https://github.com/SilyRab/AoM)
- `IEEE TAFFC 2023` **ECF** · [Multimodal Emotion-Cause Pair Extraction in Conversations](https://doi.org/10.1109/TAFFC.2022.3226559) · [Code](https://github.com/NUSTM/MECPE) · [Data](https://huggingface.co/datasets/NUSTM/ECF)
- `NAACL 2022` [COGMEN: COntextualized GNN based Multimodal Emotion recognitioN](https://aclanthology.org/2022.naacl-main.306/) · [Code](https://github.com/Exploration-Lab/COGMEN)
- `TACL 2022` [Dealing with Disagreements: Looking Beyond the Majority Vote in Subjective Annotations](https://aclanthology.org/2022.tacl-1.6/)
- `ACL Findings 2022` [EmoCaps: Emotion Capsule based Model for Conversational Emotion Recognition](https://aclanthology.org/2022.findings-acl.126/)
- `ACL 2022` [M3ED: Multi-modal Multi-scene Multi-label Emotional Dialogue Database](https://aclanthology.org/2022.acl-long.391/) · [Data](https://github.com/AIM3-RUC/RUCM3ED)
- `MMMPIE Workshop 2022` [Shapes of Emotions: Multimodal Emotion Recognition in Conversations via Emotion Shifts](https://aclanthology.org/2022.mmmpie-1.6/)
- `ACL-IJCNLP 2021` **DAG-ERC** · [Directed Acyclic Graph Network for Conversational Emotion Recognition](https://aclanthology.org/2021.acl-long.123/) · [Code](https://github.com/shenwzh3/DAG-ERC)
- `EMNLP 2021` [Joint Multi-modal Aspect-Sentiment Analysis with Auxiliary Cross-modal Relation Detection](https://aclanthology.org/2021.emnlp-main.360/)
- `ACL-IJCNLP 2021` [MMGCN: Multimodal Fusion via Deep Graph Convolution Network for Emotion Recognition in Conversation](https://aclanthology.org/2021.acl-long.440/) · [Code](https://github.com/AIM3-RUC/MMGCN)
- `EMNLP Findings 2020` [COSMIC: COmmonSense knowledge for eMotion Identification in Conversations](https://aclanthology.org/2020.findings-emnlp.224/) · [Code](https://github.com/declare-lab/conv-emotion/tree/master/COSMIC)
- `EMNLP-IJCNLP 2019` [DialogueGCN: A Graph Convolutional Neural Network for Emotion Recognition in Conversation](https://aclanthology.org/D19-1015/) · [Code](https://github.com/declare-lab/conv-emotion/tree/master/DialogueGCN)
- `ACL 2019` [MELD: A Multimodal Multi-Party Dataset for Emotion Recognition in Conversations](https://aclanthology.org/P19-1050/) · [Code](https://github.com/declare-lab/MELD) · [Data](https://huggingface.co/datasets/declare-lab/MELD) · [Project](https://affective-meld.github.io/)
- `NAACL 2018` **CMN** · [Conversational Memory Network for Emotion Recognition in Dyadic Dialogue Videos](https://aclanthology.org/N18-1193/) · [Code](https://github.com/declare-lab/conv-emotion/tree/master/CMN)
- `EMNLP 2018` [ICON: Interactive Conversational Memory Network for Multimodal Emotion Detection](https://aclanthology.org/D18-1280/) · [Code](https://github.com/declare-lab/conv-emotion/tree/master/ICON)
- `ACL 2017` **bc-LSTM** · [Context-Dependent Sentiment Analysis in User-Generated Videos](https://aclanthology.org/P17-1081/) · [Code](https://github.com/declare-lab/contextual-utterance-level-multimodal-sentiment-analysis)

**Study guide** · [MELD](BENCHMARKS.md#study-x16) · [M³ED](BENCHMARKS.md#study-x17) · [EmotionTalk](BENCHMARKS.md#study-x20) · [AkaCE](BENCHMARKS.md#study-x61) · [ECF](BENCHMARKS.md#study-u051) · [SemEval 2024 Task 3](BENCHMARKS.md#study-x23) · [EmoSign](BENCHMARKS.md#study-nx14) · [eJSL Dialog](BENCHMARKS.md#study-nx15)

[↑ Chapter 3](#sec-3) · [All topics](#index)

<a name="sec-3-4"></a>

### 3.4 Affective responses to art, photographs and music

Distinguish the mood attributed to a work from the response it evokes in a particular viewer or listener. · [BibTeX · 8 works](data/by-section/3.4.bib)

- `ICASSP 2024` [Emotion-Aligned Contrastive Learning Between Images and Music](https://doi.org/10.1109/icassp48485.2024.10447276) · [arXiv](https://arxiv.org/abs/2308.12610)
- `CVPR 2023` [Affection: Learning Affective Explanations for Real-World Visual Data](https://openaccess.thecvf.com/content/CVPR2023/papers/Achlioptas_Affection_Learning_Affective_Explanations_for_Real-World_Visual_Data_CVPR_2023_paper.pdf) · [Code](https://github.com/affectivetools/eeai) · [Project](https://affective-explanations.org/)
- `CVPR 2023` [VILA: Learning Image Aesthetics From User Comments With Vision-Language Pretraining](https://doi.org/10.1109/cvpr52729.2023.00968)
- `arXiv 2022` **MuVi** · [Predicting emotion from music videos: exploring the relative contribution of visual and auditory information to affective responses](https://arxiv.org/abs/2202.10453)
- `CVPR 2021` [ArtEmis: Affective Language for Visual Art](https://openaccess.thecvf.com/content/CVPR2021/html/Achlioptas_ArtEmis_Affective_Language_for_Visual_Art_CVPR_2021_paper.html) · [Code](https://github.com/optas/artemis) · [Data](https://github.com/optas/artemis#dataset)
- `PLOS ONE 2017` **DEAM** · [Developing a benchmark for emotional analysis of music](https://doi.org/10.1371/journal.pone.0173392) · [Data](https://cvml.unige.ch/databases/DEAM/)
- `LREC 2012` [A Parallel Corpus of Music and Lyrics Annotated with Emotions](https://aclanthology.org/L12-1425/)
- `ICMLA 2008` [Multimodal Music Mood Classification using Audio and Lyrics](https://doi.org/10.1109/icmla.2008.96)

**Study guide** · [ArtEmis](BENCHMARKS.md#study-x54) · [Affection](BENCHMARKS.md#study-u077) · [Music and lyrics](BENCHMARKS.md#study-nu13) · [DEAM](BENCHMARKS.md#study-nu14) · [MuVi](BENCHMARKS.md#study-u079)

[↑ Chapter 3](#sec-3) · [All topics](#index)

<a name="sec-3-5"></a>

### 3.5 Physiological signals and subjective experience

Compare a participant’s physiological measurements with their own report, an observer’s judgment and the intended effect of a stimulus. · [BibTeX · 9 works](data/by-section/3.5.bib)

- `arXiv 2026` [A Unified Framework for EEG-Video Emotion Recognition with Brain Anatomy and Temporal Priors](https://arxiv.org/abs/2611.38605)
- `arXiv 2026` **PhysioToM** · [Can Multimodal Large Language Models Empathize with You? A Physiology-Oriented, Privacy-Preserving Benchmark for Empathy Accuracy](https://arxiv.org/abs/2612.19234)
- `arXiv 2026` [From Posed Toward Spontaneous Facial Expressions: A Ground-Truth Ceiling in Emotion Recognition under HMD Occlusion](https://arxiv.org/abs/2612.22608)
- `IEEE TAFFC 2021` [AMIGOS: A Dataset for Affect, Personality and Mood Research on Individuals and Groups](https://doi.org/10.1109/TAFFC.2018.2884461)
- `IEEE Transactions on Cybernetics 2019` [EmotionMeter: A Multimodal Framework for Recognizing Human Emotions](https://doi.org/10.1109/TCYB.2018.2797176)
- `IEEE JBHI 2018` [DREAMER: A Database for Emotion Recognition Through EEG and ECG Signals From Wireless Low-cost Off-the-Shelf Devices](https://doi.org/10.1109/JBHI.2017.2688239) · [Data](https://zenodo.org/records/546113)
- `ICONIP 2017` [Multimodal Emotion Recognition Using Deep Neural Networks](https://doi.org/10.1007/978-3-319-70093-9_86)
- `IEEE TAFFC 2012` [DEAP: A Database for Emotion Analysis Using Physiological Signals](https://doi.org/10.1109/T-AFFC.2011.15)
- `Interspeech 2008` [Assessing agreement of observer- and self-annotations in spontaneous multimodal emotion data](https://www.isca-archive.org/interspeech_2008/truong08_interspeech.pdf)

**Study guide** · [DEAP](BENCHMARKS.md#study-x15) · [DREAMER](BENCHMARKS.md#study-nu15) · [AMIGOS](BENCHMARKS.md#study-x14) · [PhysioToM](BENCHMARKS.md#study-nx17)

[↑ Chapter 3](#sec-3) · [All topics](#index)

<a name="sec-3-6"></a>

### 3.6 Fusion and representation learning

Where do asynchronous words, gestures and vocal cues meet? Compare tensor products, memory, attention and shared representations. · [BibTeX · 16 works](data/by-section/3.6.bib)

- `COLING 2025` **SFTTR** · [Sequential Fusion of Text-close and Text-far Representations for Multimodal Sentiment Analysis](https://aclanthology.org/2025.coling-main.4/)
- `CVPR 2024` **CorrKD** · [Correlation-Decoupled Knowledge Distillation for Multimodal Sentiment Analysis with Incomplete Modalities](https://openaccess.thecvf.com/content/CVPR2024/papers/Li_Correlation-Decoupled_Knowledge_Distillation_for_Multimodal_Sentiment_Analysis_with_Incomplete_Modalities_CVPR_2024_paper.pdf)
- `CVPR 2023` **EmotionCLIP** · [Learning Emotion Representations from Verbal and Nonverbal Communication](https://openaccess.thecvf.com/content/CVPR2023/papers/Zhang_Learning_Emotion_Representations_From_Verbal_and_Nonverbal_Communication_CVPR_2023_paper.pdf)
- `EMNLP 2021` **MMIM** · [Improving Multimodal Fusion with Hierarchical Mutual Information Maximization for Multimodal Sentiment Analysis](https://aclanthology.org/2021.emnlp-main.723/) · [Code](https://github.com/declare-lab/Multimodal-Infomax)
- `ACL-IJCNLP 2021` **MMIN** · [Missing Modality Imagination Network for Emotion Recognition with Uncertain Missing Modalities](https://aclanthology.org/2021.acl-long.203/) · [Code](https://github.com/AIM3-RUC/MMIN/tree/master)
- `NAACL 2021` [MTAG: Modal-Temporal Attention Graph for Unaligned Human Multimodal Language Sequences](https://aclanthology.org/2021.naacl-main.79/) · [Code](https://github.com/jedyang97/MTAG)
- `ACL 2020` **MAG** · [Integrating Multimodal Information in Large Pretrained Transformers](https://aclanthology.org/2020.acl-main.214/) · [Code](https://github.com/WasifurRahman/BERT_multimodal_transformer)
- `ACM MM 2020` [MISA: Modality-Invariant and -Specific Representations for Multimodal Sentiment Analysis](https://doi.org/10.1145/3394171.3413678) · [Code](https://github.com/declare-lab/MISA)
- `AAAI 2019` **MCTN** · [Found in Translation: Learning Robust Joint Representations by Cyclic Translations between Modalities](https://doi.org/10.1609/aaai.v33i01.33016892) · [arXiv](https://arxiv.org/abs/1812.07809) · [Code](https://github.com/hainow/MCTN)
- `ICLR 2019` **MFM** · [Learning Factorized Multimodal Representations](https://openreview.net/pdf?id=rygqqsA9KX) · [arXiv](https://arxiv.org/abs/1806.06176) · [Code](https://github.com/pliang279/factorized)
- `ACL 2019` [Multimodal Transformer for Unaligned Multimodal Language Sequences](https://aclanthology.org/P19-1656/) · [Code](https://github.com/yaohungt/Multimodal-Transformer)
- `ACL 2018` **LMF** · [Efficient Low-rank Multimodal Fusion With Modality-Specific Factors](https://aclanthology.org/P18-1209/) · [Code](https://github.com/Justin1904/Low-rank-Multimodal-Fusion)
- `AAAI 2018` **MFN** · [Memory Fusion Network for Multi-View Sequential Learning](https://doi.org/10.1609/aaai.v32i1.12021) · [arXiv](https://arxiv.org/abs/1802.00927) · [Code](https://github.com/pliang279/MFN)
- `EMNLP 2018` **RMFN** · [Multimodal Language Analysis with Recurrent Multistage Fusion](https://aclanthology.org/D18-1014/)
- `EMNLP 2017` **TFN** · [Tensor Fusion Network for Multimodal Sentiment Analysis](https://aclanthology.org/D17-1115/)
- `ICMI 2004` [Analysis of emotion recognition using facial expressions, speech and multimodal information](https://doi.org/10.1145/1027933.1027968)

[↑ Chapter 3](#sec-3) · [All topics](#index)

<a name="sec-3-7"></a>

### 3.7 Missing and conflicting signals

An absent voice, a corrupted recording and a sarcastic delivery call for different tests of robustness. · [BibTeX · 19 works](data/by-section/3.7.bib)

- `EACL 2026` [Do Audio LLMs Really LISTEN, or Just Transcribe? Measuring Lexical vs. Acoustic Emotion Cues Reliance](https://aclanthology.org/2026.eacl-long.274/) · [Code](https://github.com/DeliJingyiC/LISTEN) · [Data](https://huggingface.co/datasets/VibeCheck1/LISTEN_full) · [Project](https://delijingyic.github.io/LISTEN-website/)
- `ACL Findings 2026` [EmoMM: Benchmarking and Steering MLLM for Multimodal Emotion Recognition under Conflict and Missingness](https://aclanthology.org/2026.findings-acl.1018/)
- `ACM MM 2026` [Face Is Not All You Need: MIME Benchmark for Incomplete Multimodal Emotion Recognition](https://doi.org/10.1145/3767308.3838643)
- `arXiv 2026` [HumDial-EIBench: A Human-Recorded Multi-Turn Emotional Intelligence Benchmark for Audio Language Models](https://arxiv.org/abs/2604.11594)
- `EMNLP 2026` [HyDRA: Hyperbolic Damage-aware Recovery and Adaptation for Robust Multimodal Sentiment Analysis with Incomplete Data](https://aclanthology.org/2026.emnlp-main.2492/)
- `EMNLP Findings 2026` [MissMAC-Bench: Building Solid Benchmark for Missing Modality Issue in Robust Multimodal Affective Computing](https://aclanthology.org/2026.findings-emnlp.978/)
- `EMNLP Findings 2026` [Robust Multimodal Sentiment Analysis with Incomplete Modalities via Semantic-aware Completeness based Reconstruction](https://aclanthology.org/2026.findings-emnlp.17/)
- `ACL Findings 2026` **EASE** · [Uncertainty-Calibrated Elastic Alignment for Multimodal Sentiment Analysis with Missing Modalities](https://aclanthology.org/2026.findings-acl.260/)
- `ACM MM 2025` [Benchmarking and Bridging Emotion Conflicts for Multimodal Emotion Reasoning](https://doi.org/10.1145/3746027.3754856)
- `CVPR 2024` **CorrKD** · [Correlation-Decoupled Knowledge Distillation for Multimodal Sentiment Analysis with Incomplete Modalities](https://openaccess.thecvf.com/content/CVPR2024/papers/Li_Correlation-Decoupled_Knowledge_Distillation_for_Multimodal_Sentiment_Analysis_with_Incomplete_Modalities_CVPR_2024_paper.pdf)
- `CVPR 2023` [DIP: Dual Incongruity Perceiving Network for Sarcasm Detection](https://doi.org/10.1109/cvpr52729.2023.00250)
- `TACL 2023` [MissModal: Increasing Robustness to Missing Modality in Multimodal Sentiment Analysis](https://aclanthology.org/2023.tacl-1.94/)
- `NAACL 2022` [Analyzing Modality Robustness in Multimodal Sentiment Analysis](https://aclanthology.org/2022.naacl-main.50/)
- `ACL-IJCNLP 2021` **MMIN** · [Missing Modality Imagination Network for Emotion Recognition with Uncertain Missing Modalities](https://aclanthology.org/2021.acl-long.203/) · [Code](https://github.com/AIM3-RUC/MMIN/tree/master)
- `EMNLP Findings 2020` [Modeling Intra and Inter-modality Incongruity for Multi-Modal Sarcasm Detection](https://aclanthology.org/2020.findings-emnlp.124/)
- `AAAI 2019` **MCTN** · [Found in Translation: Learning Robust Joint Representations by Cyclic Translations between Modalities](https://doi.org/10.1609/aaai.v33i01.33016892) · [arXiv](https://arxiv.org/abs/1812.07809) · [Code](https://github.com/hainow/MCTN)
- `ACL 2019` [Multi-Modal Sarcasm Detection in Twitter with Hierarchical Fusion Model](https://aclanthology.org/P19-1239/)
- `ACL 2019` **MUStARD** · [Towards Multimodal Sarcasm Detection (An Obviously Perfect Paper)](https://aclanthology.org/P19-1455/) · [Code](https://github.com/soujanyaporia/MUStARD) · [Data](https://huggingface.co/datasets/MichiganNLP/MUStARD)
- `Psychological Science 2010` [I Feel Your Voice: Cultural Differences in the Multisensory Perception of Emotion](https://doi.org/10.1177/0956797610380698)

**Study guide** · [MissMAC-Bench](BENCHMARKS.md#study-x30) · [LISTEN](BENCHMARKS.md#study-x63) · [MUStARD](BENCHMARKS.md#study-x69) · [HumDial-EIBench](BENCHMARKS.md#study-x40)

[↑ Chapter 3](#sec-3) · [All topics](#index)

<a name="sec-3-8"></a>

### 3.8 Multimodal language models for affective reasoning

Read explanations alongside the speech segments, visible actions or social context that could support them. · [BibTeX · 18 works](data/by-section/3.8.bib)

- `ICLR 2026` [AVERE: Improving Audiovisual Emotion Reasoning with Preference Optimization](https://proceedings.iclr.cc/paper_files/paper/2026/hash/1787533e171dcc8549cc2eb5a4840eec-Abstract-Conference.html)
- `ACL Findings 2026` **OmniCoT · DyME-GRPO** · [Beyond Modality Collapse: Taming Guided Modality Entropy for Omni-modal Emotion Reasoning](https://aclanthology.org/2026.findings-acl.1044/)
- `arXiv 2026` [Causal-EVC: Breaking Emotional Spurious Causality via Spatiotemporal Grounding and Counterfactual Intervention](https://arxiv.org/abs/2609.36776)
- `arXiv 2026` **TRACE** · [Cognition-Oriented Emotion Tracing from Causes to Consequences in Real-World Social Scenes](https://arxiv.org/abs/2610.11410)
- `ACM MM 2026` [EmoBench-M: Benchmarking Emotional Intelligence for Multimodal Large Language Models](https://doi.org/10.1145/3767308.3835627) · [arXiv](https://arxiv.org/abs/2502.04424) · [Code](https://github.com/Emo-gml/EmoBench-M) · [Project](https://emo-gml.github.io/)
- `arXiv 2026` [Emotion Across Speech and Faces: Shared Affective Mechanisms in Multimodal Foundation Models](https://arxiv.org/abs/2608.17102)
- `ACL Findings 2026` [JX4MEI: Multimodal Semantically-Enhanced LLM for Joint Multimodal Emotion-Intent Explanation and Classification](https://aclanthology.org/2026.findings-acl.1012/)
- `ACM MM 2026` [MER 2026: From Discriminative Emotion Recognition to Generative Emotion Understanding](https://doi.org/10.1145/3767308.3838604) · [arXiv](https://arxiv.org/abs/2604.19417) · [Code](https://github.com/zeroQiaoba/MERTools) · [Data](https://huggingface.co/datasets/MERChallenge/MER2026) · [Project](https://zeroqiaoba.github.io/MER-Challenge/)
- `arXiv 2026` [MoCA: Implicit Social Context Analysis](https://arxiv.org/abs/2608.05825)
- `EMNLP 2026` [ToM-Video: A Theory-of-Mind Video Benchmark with Spatio-Temporal Grounded Reasoning](https://aclanthology.org/2026.emnlp-main.302/)
- `ICLR 2026` [Unveiling the Cognitive Compass: Theory-of-Mind–Guided Multimodal Emotion Reasoning](https://proceedings.iclr.cc/paper_files/paper/2026/hash/89ab43b626b480347dbaccda7be8aedb-Abstract-Conference.html)
- `arXiv 2026` [XEmoGPT: An Explainable Multimodal Emotion Recognition Framework with Cue-Level Perception and Reasoning](https://arxiv.org/abs/2602.05496)
- `arXiv 2025` [AffectGPT-R1: Leveraging Reinforcement Learning for Open-Vocabulary Multimodal Emotion Recognition](https://arxiv.org/abs/2508.01318)
- `ICML 2025` **MER-Caption · MER-UniBench** · [AffectGPT: A New Dataset, Model, and Benchmark for Emotion Understanding with Multimodal Large Language Models](https://proceedings.mlr.press/v267/lian25a.html) · [Code](https://github.com/zeroQiaoba/AffectGPT/tree/master/AffectGPT) · [Data](https://huggingface.co/datasets/MERChallenge/MER2025) · [Model](https://huggingface.co/MERChallenge/AffectGPT)
- `ICML 2025` [OV-MER: Towards Open-Vocabulary Multimodal Emotion Recognition](https://proceedings.mlr.press/v267/lian25b.html) · [Code](https://github.com/zeroQiaoba/AffectGPT/tree/master/OV-MER) · [Data](https://huggingface.co/datasets/MERChallenge/MER2025)
- `arXiv 2025` [R1-Omni: Explainable Omni-Multimodal Emotion Recognition with Reinforcement Learning](https://arxiv.org/abs/2503.05379) · [Code](https://github.com/HumanMLLM/R1-Omni) · [Model](https://huggingface.co/StarJiaxing/R1-Omni-0.5B)
- `NeurIPS 2024` [Emotion-LLaMA: Multimodal Emotion Recognition and Reasoning with Instruction Tuning](https://proceedings.neurips.cc/paper_files/paper/2024/hash/c7f43ada17acc234f568dc66da527418-Abstract-Conference.html) · [Code](https://github.com/ZebangCheng/Emotion-LLaMA) · [Project](https://zebangcheng.github.io/Emotion-LLaMA/) · [Demo](https://huggingface.co/spaces/ZebangCheng/Emotion-LLaMA)
- `arXiv 2023` **EMER** · [Explainable Multimodal Emotion Recognition](https://arxiv.org/abs/2306.15401)

**Study guide** · [MER-Caption](BENCHMARKS.md#study-x29) · [MER 2026](BENCHMARKS.md#study-x38)

[↑ Chapter 3](#sec-3) · [All topics](#index)

<a name="sec-4"></a>

## 4. Cross-modal affective generation

A passenger relaxes as the last train pulls in. A caption can say “finally”, a composer can resolve a chord, and an animator can lower the shoulders. Each medium gives the author different control over the timing of relief.

<p align="center"><img src="assets/figures/generation.png" width="810" alt="Survey overview of cross-modal affective generation"></p>

[§4.1](#sec-4-1) · [§4.2](#sec-4-2) · [§4.3](#sec-4-3) · [§4.4](#sec-4-4) · [§4.5](#sec-4-5) · [§4.6](#sec-4-6) · [§4.7](#sec-4-7) · [BibTeX · 123 works](data/by-section/4.bib) · [All topics](#index)

<a name="sec-4-1"></a>

### 4.1 Affective captioning and visual storytelling

Follow sentiment control from the choice of a word in a caption to the order of emotional changes across a story. · [BibTeX · 11 works](data/by-section/4.1.bib)

- `ICME 2026` [EmoStory: Emotion-Aware Story Generation](https://doi.org/10.1109/icme66108.2026.11790650) · [arXiv](https://arxiv.org/abs/2603.10349) · [Code](https://github.com/JingyuanYY/EmoStory)
- `CVPR 2023` [Affection: Learning Affective Explanations for Real-World Visual Data](https://openaccess.thecvf.com/content/CVPR2023/papers/Achlioptas_Affection_Learning_Affective_Explanations_for_Real-World_Visual_Data_CVPR_2023_paper.pdf) · [Code](https://github.com/affectivetools/eeai) · [Project](https://affective-explanations.org/)
- `ACL 2023` **StyleVSG** · [Attractive Storyteller: Stylized Visual Storytelling with Unpaired Text](https://aclanthology.org/2023.acl-long.619/) · [Code](https://github.com/DingyiYang/StyleVSG)
- `CVPR 2023` [ConZIC: Controllable Zero-Shot Image Captioning by Sampling-Based Polishing](https://openaccess.thecvf.com/content/CVPR2023/html/Zeng_ConZIC_Controllable_Zero-Shot_Image_Captioning_by_Sampling-Based_Polishing_CVPR_2023_paper.html) · [Code](https://github.com/joeyz0z/ConZIC) · [Demo](https://huggingface.co/spaces/jiaqingj/ConZIC)
- `WWW Companion 2022` [ViNTER: Image Narrative Generation with Emotion-Arc-Aware Transformer](https://doi.org/10.1145/3487553.3524649) · [arXiv](https://arxiv.org/abs/2202.07305)
- `AIIDE INT workshop 2022` [Visual Story Generation Based on Emotion and Keywords](https://arxiv.org/abs/2301.02777) · [Code](https://github.com/Stry233/Visual-Story-Generation-Based-on-Emotional-and-Keyword-Scheme)
- `CVPR 2021` [ArtEmis: Affective Language for Visual Art](https://openaccess.thecvf.com/content/CVPR2021/html/Achlioptas_ArtEmis_Affective_Language_for_Visual_Art_CVPR_2021_paper.html) · [Code](https://github.com/optas/artemis) · [Data](https://github.com/optas/artemis#dataset)
- `CVPR 2019` [MSCap: Multi-Style Image Captioning With Unpaired Stylized Text](https://openaccess.thecvf.com/content_CVPR_2019/html/Guo_MSCap_Multi-Style_Image_Captioning_With_Unpaired_Stylized_Text_CVPR_2019_paper.html)
- `CVPR 2018` [SemStyle: Learning to Generate Stylised Image Captions Using Unaligned Text](https://openaccess.thecvf.com/content_cvpr_2018/html/Mathews_SemStyle_Learning_to_CVPR_2018_paper.html) · [Code](https://github.com/computationalmedia/semstyle) · [Demo](https://almath123.github.io/semstyle_examples/)
- `ECCV 2018` **SF-LSTM** · [“Factual” or “Emotional”: Stylized Image Captioning with Adaptive Learning and Attention](https://openaccess.thecvf.com/content_ECCV_2018/html/Tianlang_Chen_Factual_or_Emotional_ECCV_2018_paper.html)
- `AAAI 2016` [SentiCap: Generating Image Descriptions with Sentiments](https://doi.org/10.1609/aaai.v30i1.10475) · [Data](https://users.cecs.anu.edu.au/~u4534172/senticap.html)

**Study guide** · [ArtEmis](BENCHMARKS.md#study-x54) · [Affection](BENCHMARKS.md#study-u077) · [SentiCap](BENCHMARKS.md#study-g001) · [Image Narrative](BENCHMARKS.md#study-g002)

[↑ Chapter 4](#sec-4) · [All topics](#index)

<a name="sec-4-2"></a>

### 4.2 Emotional image and video generation

What changes when an editor varies light, objects or events to evoke a feeling? Check which parts of the source should survive. · [BibTeX · 26 works](data/by-section/4.2.bib)

- `IJCV 2026` [Affective Image Editing: Shaping Emotional Factors via Text Descriptions](https://doi.org/10.1007/s11263-025-02678-y) · [arXiv](https://arxiv.org/abs/2505.18699)
- `ICME 2026` [EmoStory: Emotion-Aware Story Generation](https://doi.org/10.1109/icme66108.2026.11790650) · [arXiv](https://arxiv.org/abs/2603.10349) · [Code](https://github.com/JingyuanYY/EmoStory)
- `CVPR 2026` [EmoStyle: Emotion-Driven Image Stylization](https://openaccess.thecvf.com/content/CVPR2026/html/Yang_EmoStyle_Emotion-Driven_Image_Stylization_CVPR_2026_paper.html) · [Project](https://vcc.tech/research/2026/EmoStyle)
- `arXiv 2026` [EmoTrace-Bench: Diagnosing Emotional Expression in Text-to-Video Generation through Controlled Cues and Intensity](https://arxiv.org/abs/2610.15452) · [Data](https://github.com/Tonyheng6/EmoTrace-Bench)
- `AAAI 2026` [EmoVid: A Multimodal Emotion Video Dataset for Emotion-Centric Video Understanding and Generation](https://doi.org/10.1609/aaai.v40i10.37813) · [arXiv](https://arxiv.org/abs/2511.11002) · [Project](https://zane-zyqiu.github.io/EmoVid/)
- `arXiv 2026` [EmoWorld: A Decoupled Affective Field for Controllable Emotional Scene Video Generation](https://arxiv.org/abs/2608.06231)
- `arXiv 2026` [E³mo-Bench: A Scalable Benchmark for Multimodal Evoked and Expressed Emotion Understanding via Bayesian Pairwise Alignment](https://arxiv.org/abs/2608.10796) · [Code](https://github.com/workerred/E3moBench) · [Data](https://huggingface.co/datasets/Workerred/E3mo-Bench)
- `arXiv 2026` [IECLA: Interpretable Emotion Contribution Learning for Affective Image Editing](https://arxiv.org/abs/2610.25015)
- `IEEE TAFFC 2026` [Moodifier: MLLM-Enhanced Emotion-Driven Image Editing](https://doi.org/10.1109/taffc.2026.3745317) · [arXiv](https://arxiv.org/abs/2507.14024)
- `IEEE TPAMI 2026` [Toward Deeper Emotional Reflection: Crafting Affective Image Filters With Generative Priors](https://doi.org/10.1109/TPAMI.2025.3643911) · [arXiv](https://arxiv.org/abs/2512.17376)
- `IEEE TMM 2026` **EMSYNC** · [Video Soundtrack Generation by Aligning Emotions and Temporal Boundaries](https://doi.org/10.1109/tmm.2026.3701535) · [arXiv](https://arxiv.org/abs/2502.10154) · [Code](https://github.com/serkansulun/emsync)
- `CVPR 2025` [EmoEdit: Evoking Emotions through Image Manipulation](https://openaccess.thecvf.com/content/CVPR2025/papers/Yang_EmoEdit_Evoking_Emotions_through_Image_Manipulation_CVPR_2025_paper.pdf) · [Code](https://github.com/JingyuanYY/EmoEdit)
- `ICCV 2025` [EmotiCrafter: Text-to-Emotional-Image Generation based on Valence-Arousal Model](https://openaccess.thecvf.com/content/ICCV2025/papers/Dang_EmotiCrafter_Text-to-Emotional-Image_Generation_based_on_Valence-Arousal_Model_ICCV_2025_paper.pdf) · [Code](https://github.com/idvxlab/EmotiCrafter)
- `arXiv 2025` [Emotion-Director: Bridging Affective Shortcut in Emotion-Oriented Image Generation](https://arxiv.org/abs/2512.19479)
- `arXiv 2025` [LARA-Gen: Enabling Continuous Emotion Control for Music Generation Models via Latent Affective Representation Alignment](https://arxiv.org/abs/2510.05875v3) · [Project](https://anonymous2232330.github.io/laragen-web/) · [Model](https://huggingface.co/LSM571/LARA-Gen)
- `CVPR 2024` [EmoGen: Emotional Image Content Generation with Text-to-Image Diffusion Models](https://openaccess.thecvf.com/content/CVPR2024/papers/Yang_EmoGen_Emotional_Image_Content_Generation_with_Text-to-Image_Diffusion_Models_CVPR_2024_paper.pdf) · [Project](https://vcc.tech/research/2024/EmoGen)
- `Expert Systems with Applications 2024` **MuVi-Sync** · [Video2Music: Suitable music generation from videos using an Affective Multimodal Transformer model](https://doi.org/10.1016/j.eswa.2024.123640) · [arXiv](https://arxiv.org/abs/2311.00968) · [Code](https://github.com/AMAAI-Lab/Video2Music) · [Data](https://zenodo.org/records/10057093) · [Project](https://amaai-lab.github.io/Video2Music/) · [Demo](https://huggingface.co/spaces/amaai-lab/video2music)
- `ICCV 2023` [Affective Image Filter: Reflecting Emotions from Text to Images](https://openaccess.thecvf.com/content/ICCV2023/html/Weng_Affective_Image_Filter_Reflecting_Emotions_from_Text_to_Images_ICCV_2023_paper.html) · [Code](https://github.com/zpx0922/Affective_Image_Filter)
- `ACL 2023` **StyleVSG** · [Attractive Storyteller: Stylized Visual Storytelling with Unpaired Text](https://aclanthology.org/2023.acl-long.619/) · [Code](https://github.com/DingyiYang/StyleVSG)
- `WWW Companion 2022` [ViNTER: Image Narrative Generation with Emotion-Arc-Aware Transformer](https://doi.org/10.1145/3487553.3524649) · [arXiv](https://arxiv.org/abs/2202.07305)
- `AIIDE INT workshop 2022` [Visual Story Generation Based on Emotion and Keywords](https://arxiv.org/abs/2301.02777) · [Code](https://github.com/Stry233/Visual-Story-Generation-Based-on-Emotional-and-Keyword-Scheme)
- `ISMIR 2021` [EMOPIA: A Multi-Modal Pop Piano Dataset For Emotion Recognition and Emotion-based Music Generation](https://zenodo.org/records/5624519) · [arXiv](https://arxiv.org/abs/2108.01374) · [Code](https://github.com/annahung31/EMOPIA) · [Data](https://zenodo.org/record/5090631) · [Project](https://annahung31.github.io/EMOPIA/)
- `CVPR 2019` [MSCap: Multi-Style Image Captioning With Unpaired Stylized Text](https://openaccess.thecvf.com/content_CVPR_2019/html/Guo_MSCap_Multi-Style_Image_Captioning_With_Unpaired_Stylized_Text_CVPR_2019_paper.html)
- `ECCV 2018` **SF-LSTM** · [“Factual” or “Emotional”: Stylized Image Captioning with Adaptive Learning and Attention](https://openaccess.thecvf.com/content_ECCV_2018/html/Tianlang_Chen_Factual_or_Emotional_ECCV_2018_paper.html)
- `AAAI 2016` [SentiCap: Generating Image Descriptions with Sentiments](https://doi.org/10.1609/aaai.v30i1.10475) · [Data](https://users.cecs.anu.edu.au/~u4534172/senticap.html)
- `CVPR 2015` [A Mixed Bag of Emotions: Model, Predict, and Transfer Emotion Distributions](https://openaccess.thecvf.com/content_cvpr_2015/html/Peng_A_Mixed_Bag_2015_CVPR_paper.html)

**Study guide** · [SentiCap](BENCHMARKS.md#study-g001) · [Image Narrative](BENCHMARKS.md#study-g002) · [EmoVid](BENCHMARKS.md#study-g013) · [EMOPIA](BENCHMARKS.md#study-g018) · [MuVi-Sync](BENCHMARKS.md#study-g021)

[↑ Chapter 4](#sec-4) · [All topics](#index)

<a name="sec-4-3"></a>

### 4.3 Musical expression and video scoring

Compare control over a symbolic score, a synthesized waveform and the moment music changes with an onscreen event. · [BibTeX · 14 works](data/by-section/4.3.bib)

- `arXiv 2026` [How Well Do Generative Music Models Follow Emotion Conditioning?](https://arxiv.org/abs/2608.29987)
- `IEEE TMM 2026` **EMSYNC** · [Video Soundtrack Generation by Aligning Emotions and Temporal Boundaries](https://doi.org/10.1109/tmm.2026.3701535) · [arXiv](https://arxiv.org/abs/2502.10154) · [Code](https://github.com/serkansulun/emsync)
- `HCMIR workshop 2025` [AImoclips: A Benchmark for Evaluating Emotion Conveyance in Text-to-Music Generation](https://arxiv.org/abs/2509.00813) · [Data](https://doi.org/10.5281/zenodo.23219643) · [Project](https://github.com/HunRotation/AImoclips)
- `CVPR 2025` [FilmComposer: LLM-Driven Music Production for Silent Film Clips](https://openaccess.thecvf.com/content/CVPR2025/html/Xie_FilmComposer_LLM-Driven_Music_Production_for_Silent_Film_Clips_CVPR_2025_paper.html) · [Code](https://github.com/Apple-jun/FilmComposer) · [Data](https://huggingface.co/datasets/apple-jun/MusicPro-7k) · [Project](https://apple-jun.github.io/FilmComposer.github.io/)
- `arXiv 2025` [LARA-Gen: Enabling Continuous Emotion Control for Music Generation Models via Latent Affective Representation Alignment](https://arxiv.org/abs/2510.05875v3) · [Project](https://anonymous2232330.github.io/laragen-web/) · [Model](https://huggingface.co/LSM571/LARA-Gen)
- `arXiv 2025` [Multi Agents Semantic Emotion Aligned Music to Image Generation with Music Derived Captions](https://arxiv.org/abs/2512.23320)
- `NAACL 2024` [Mustango: Toward Controllable Text-to-Music Generation](https://aclanthology.org/2024.naacl-long.459/) · [Code](https://github.com/AMAAI-Lab/mustango) · [Data](https://huggingface.co/datasets/amaai-lab/MusicBench) · [Project](https://amaai-lab.github.io/mustango/) · [Model](https://huggingface.co/declare-lab/mustango) · [Demo](https://huggingface.co/spaces/declare-lab/mustango)
- `Expert Systems with Applications 2024` **MuVi-Sync** · [Video2Music: Suitable music generation from videos using an Affective Multimodal Transformer model](https://doi.org/10.1016/j.eswa.2024.123640) · [arXiv](https://arxiv.org/abs/2311.00968) · [Code](https://github.com/AMAAI-Lab/Video2Music) · [Data](https://zenodo.org/records/10057093) · [Project](https://amaai-lab.github.io/Video2Music/) · [Demo](https://huggingface.co/spaces/amaai-lab/video2music)
- `AIMLSystems 2023` [ScripTONES: Sentiment-Conditioned Music Generation for Movie Scripts](https://doi.org/10.1145/3639856.3639891) · [arXiv](https://arxiv.org/abs/2401.07084)
- `ICCV 2023` **SymMV** · [Video Background Music Generation: Dataset, Method and Evaluation](https://openaccess.thecvf.com/content/ICCV2023/html/Zhuo_Video_Background_Music_Generation_Dataset_Method_and_Evaluation_ICCV_2023_paper.html) · [Code](https://github.com/zhuole1025/SymMV)
- `IEEE Access 2022` [Symbolic music generation conditioned on continuous-valued emotions](https://doi.org/10.1109/access.2022.3169744) · [arXiv](https://arxiv.org/abs/2203.16165) · [Code](https://github.com/serkansulun/midi-emotion)
- `EMNLP 2022` [TeleMelody: Lyric-to-Melody Generation with a Template-Based Two-Stage Method](https://aclanthology.org/2022.emnlp-main.364/) · [Code](https://github.com/microsoft/muzic/tree/main/telemelody) · [Demo](https://speechresearch.github.io/telemelody/)
- `ISMIR 2021` [EMOPIA: A Multi-Modal Pop Piano Dataset For Emotion Recognition and Emotion-based Music Generation](https://zenodo.org/records/5624519) · [arXiv](https://arxiv.org/abs/2108.01374) · [Code](https://github.com/annahung31/EMOPIA) · [Data](https://zenodo.org/record/5090631) · [Project](https://annahung31.github.io/EMOPIA/)
- `ICASSP 2019` [Learning Affective Correspondence between Music and Image](https://doi.org/10.1109/icassp.2019.8683133) · [arXiv](https://arxiv.org/abs/1904.00150)

**Study guide** · [EMOPIA](BENCHMARKS.md#study-g018) · [AImoclips](BENCHMARKS.md#study-g024) · [SymMV](BENCHMARKS.md#study-ng09) · [MuVi-Sync](BENCHMARKS.md#study-g021)

[↑ Chapter 4](#sec-4) · [All topics](#index)

<a name="sec-4-4"></a>

### 4.4 Expressive speech synthesis and dubbing

Separate the effects of speaker identity, delivery, intensity and timing when a line is synthesized or dubbed. · [BibTeX · 24 works](data/by-section/4.4.bib)

- `ACL Findings 2026` [Affectron: Emotional Speech Synthesis with Affective and Contextually Aligned Nonverbal Vocalizations](https://aclanthology.org/2026.findings-acl.1369/) · [Code](https://github.com/Choddeok/Affectron) · [Demo](https://choddeok.github.io/Affectron/)
- `IJCAI 2026` **ESD-plus** · [Emo-LiPO: Listwise Preference Optimization for Fine-Grained Emotion Intensity Control in LLM-based Text-to-Speech](https://doi.org/10.24963/ijcai.2026/652) · [arXiv](https://arxiv.org/abs/2606.13006)
- `arXiv 2026` [EmoFI-TTS: Face-Conditioned Expressive Voice Synthesis with Intensity Modulation](https://arxiv.org/abs/2610.30477) · [Model](https://huggingface.co/luel/emofi-tts)
- `EMNLP 2026` [EmoTra-TTS: Smooth Intra-Utterance Emotion Transitions for Speech Synthesis](https://aclanthology.org/2026.emnlp-main.736/) · [Code](https://github.com/Liu-Tianchi/EmoTra-TTS) · [Demo](https://liu-tianchi.github.io/EmoTra_DemoPage/)
- `arXiv 2026` [HybridEmo: Multi-Emotion Modeling for Instruction-Following TTS](https://arxiv.org/abs/2608.30325) · [Code](https://github.com/ictnlp/HybridEmo) · [Model](https://huggingface.co/ICTNLP/HybridEmo) · [Demo](https://zhouyan19.github.io/HybridEmo-demo/)
- `AAAI 2026` [InstructDubber: Instruction-based Alignment for Zero-shot Movie Dubbing](https://doi.org/10.1609/aaai.v40i15.38298) · [arXiv](https://arxiv.org/abs/2512.17154) · [Code](https://github.com/ZZDoog/InstructDubber) · [Demo](https://zzdoog.github.io/InstructDubber/)
- `ICASSP 2025` [Emo-DPO: Controllable Emotional Speech Synthesis through Direct Preference Optimization](https://doi.org/10.1109/icassp49660.2025.10888737) · [arXiv](https://arxiv.org/abs/2409.10157) · [Demo](https://xiaoxue1117.github.io/Emo-tts-dpo/)
- `CVPR 2025` [EmoDubber: Towards High Quality and Emotion Controllable Movie Dubbing](https://openaccess.thecvf.com/content/CVPR2025/papers/Cong_EmoDubber_Towards_High_Quality_and_Emotion_Controllable_Movie_Dubbing__CVPR_2025_paper.pdf) · [Code](https://github.com/GalaxyCong/EmoDubber) · [Demo](https://galaxycong.github.io/EmoDub/)
- `ACM MM 2025` [EmoVoice: LLM-based Emotional Text-To-Speech Model with Freestyle Text Prompting](https://doi.org/10.1145/3746027.3754829) · [arXiv](https://arxiv.org/abs/2504.12867) · [Code](https://github.com/yanghaha0908/EmoVoice) · [Data](https://huggingface.co/datasets/yhaha/EmoVoice-DB) · [Project](https://yanghaha0908.github.io/EmoVoice/) · [Model](https://huggingface.co/yhaha/EmoVoice)
- `Interspeech 2025` [PromptEVC: Controllable Emotional Voice Conversion with Natural Language Prompts](https://www.isca-archive.org/interspeech_2025/qi25_interspeech.html)
- `ICCV 2025` [VoiceCraft-Dub: Automated Video Dubbing with Neural Codec Language Models](https://openaccess.thecvf.com/content/ICCV2025/html/Sung-Bin_VoiceCraft-Dub_Automated_Video_Dubbing_with_Neural_Codec_Language_Models_ICCV_2025_paper.html) · [Code](https://github.com/kaist-ami/voicecraft-dub) · [Project](https://voicecraft-dub.github.io/)
- `EMNLP 2024` [EmoKnob: Enhance Voice Cloning with Fine-Grained Emotion Control](https://aclanthology.org/2024.emnlp-main.466/) · [Code](https://github.com/tonychenxyz/emoknob) · [Project](https://emoknob.cs.columbia.edu/) · [Demo](https://huggingface.co/spaces/tonychenxyz/emo-knob)
- `Interspeech 2024` [EmoSphere-TTS: Emotional Style and Intensity Modeling via Spherical Emotion Vector for Controllable Emotional Text-to-Speech](https://www.isca-archive.org/interspeech_2024/cho24_interspeech.html) · [Code](https://github.com/Choddeok/EmoSphere-TTS) · [Demo](https://emosphere-tts.github.io/)
- `IEEE/ACM TASLP 2023` [DiCLET-TTS: Diffusion Model Based Cross-Lingual Emotion Transfer for Text-to-Speech – A Study Between English and Mandarin](https://doi.org/10.1109/TASLP.2023.3313413) · [arXiv](https://arxiv.org/abs/2309.00883) · [Demo](https://silyfox.github.io/DiCLETdemo/)
- `ICASSP 2023` [EmoDiff: Intensity Controllable Emotional Text-to-Speech with Soft-Label Guidance](https://doi.org/10.1109/icassp49357.2023.10095621) · [arXiv](https://arxiv.org/abs/2211.09496) · [Demo](https://cantabile-kwok.github.io/EmoDiff-intensity-ctrl/)
- `Interspeech 2023` [EmoMix: Emotion Mixing via Diffusion Models for Emotional Speech Synthesis](https://www.isca-archive.org/interspeech_2023/tang23_interspeech.html) · [Demo](https://is23emomix.github.io/)
- `CVPR 2023` [Learning To Dub Movies via Hierarchical Prosody Models](https://openaccess.thecvf.com/content/CVPR2023/html/Cong_Learning_To_Dub_Movies_via_Hierarchical_Prosody_Models_CVPR_2023_paper.html) · [Code](https://github.com/GalaxyCong/HPMDubbing)
- `Speech Communication 2022` [Emotional voice conversion: Theory, databases and ESD](https://doi.org/10.1016/j.specom.2021.11.006) · [Data](https://hltsingapore.github.io/ESD/download.html) · [Project](https://github.com/HLTSingapore/Emotional-Speech-Data)
- `NAACL 2022` [Empathic Machines: Using Intermediate Features as Levers to Emulate Emotions in Text-To-Speech Systems](https://aclanthology.org/2022.naacl-main.26/) · [Demo](https://emtts.github.io/tts-demo/)
- `Interspeech 2021` [Limited Data Emotional Voice Conversion Leveraging Text-to-Speech: Two-stage Sequence-to-Sequence Training](https://doi.org/10.21437/interspeech.2021-781) · [arXiv](https://arxiv.org/abs/2103.16809)
- `ICASSP 2021` **ESD transfer** · [Seen and Unseen Emotional Style Transfer for Voice Conversion with A New Emotional Speech Dataset](https://doi.org/10.1109/ICASSP39728.2021.9413391)
- `SLT 2021` [Vaw-Gan For Disentanglement And Recomposition Of Emotional Elements In Speech](https://doi.org/10.1109/slt48900.2021.9383526) · [arXiv](https://arxiv.org/abs/2011.02314)
- `ICML 2018` **GST** · [Style Tokens: Unsupervised Style Modeling, Control and Transfer in End-to-End Speech Synthesis](https://proceedings.mlr.press/v80/wang18h) · [Demo](https://google.github.io/tacotron/publications/global_style_tokens/index.html)
- `Speech Prosody 2004` [HMM-based speech synthesis with various speaking styles using model interpolation](https://www.isca-archive.org/speechprosody_2004/tachibana04_speechprosody.html)

**Study guide** · [ESD](BENCHMARKS.md#study-x26) · [ESD-plus](BENCHMARKS.md#study-g038)

[↑ Chapter 4](#sec-4) · [All topics](#index)

<a name="sec-4-5"></a>

### 4.5 Facial animation and whole-body motion

Track how facial actions, articulation, gesture, signing and whole-body motion convey meaning at different time scales. · [BibTeX · 28 works](data/by-section/4.5.bib)

- `ICLR 2026` [AUHead: Realistic Emotional Talking Head Generation via Action Units Control](https://proceedings.iclr.cc/paper_files/paper/2026/hash/6e1e1d2e58afe1007da0bb76fac722a0-Abstract-Conference.html) · [arXiv](https://arxiv.org/abs/2602.09534) · [Code](https://github.com/laura990501/AUHead_ICLR)
- `ICIC 2026` [CETalk: Continuous Valence–Arousal Control for Audio-Driven 3D Talking Head Generation](https://doi.org/10.1007/978-981-92-3397-7_46) · [arXiv](https://arxiv.org/abs/2608.15110)
- `arXiv 2026` [D-CMEG: Learning Deformable Cross-Modal Emotion Graphs for Talking Head Emotion Editing](https://arxiv.org/abs/2612.08696)
- `Joint Audio-Video Workshop 2026` [EMODY Flow: Emotion-Aware Audio-Driven Full-Body Motion Generation](https://doi.org/10.1145/3840475.3841439) · [arXiv](https://arxiv.org/abs/2609.16011) · [Code](https://github.com/krag-harsh/EMODY-Flow)
- `HAI 2026` **Haru gestures** · [Rhythmic-Semantic Co-Speech Gestures for Emotional Dialogue in Robots](https://doi.org/10.1145/3841580.3845664) · [arXiv](https://arxiv.org/abs/2611.13472)
- `arXiv 2026` [Text-Driven Emotionally Continuous Talking Face Generation](https://arxiv.org/abs/2603.06071)
- `WACV 2025` [DisFlowEm: One-Shot Emotional Talking Head Generation using Disentangled Pose and Expression Flow-Guidance](https://openaccess.thecvf.com/content/WACV2025/html/Sinha_DisFlowEm__One-Shot_Emotional_Talking_Head_Generation_using_Disentangled_Pose_WACV_2025_paper.html)
- `arXiv 2025` [EASL: Multi-Emotion Guided Semantic Disentanglement for Expressive Sign Language Generation](https://arxiv.org/abs/2511.22135)
- `arXiv 2025` [EmoSign: A Multimodal Dataset for Understanding Emotions in American Sign Language](https://arxiv.org/abs/2505.17090) · [Data](https://huggingface.co/datasets/catfang/emosign) · [Project](https://cathy-fang.com/emosign-website/)
- `ACM MM 2025` **MARS** · [REACT 2025: the Third Multiple Appropriate Facial Reaction Generation Challenge](https://doi.org/10.1145/3746027.3762244) · [arXiv](https://arxiv.org/abs/2505.17223) · [Code](https://github.com/reactmultimodalchallenge/baseline_react2025) · [Project](https://sites.google.com/view/react2025)
- `IEEE TVCG 2025` [ReactFace: Online Multiple Appropriate Facial Reaction Generation in Dyadic Interactions](https://doi.org/10.1109/tvcg.2024.3490613) · [arXiv](https://arxiv.org/abs/2305.15748) · [Code](https://github.com/lingjivoo/ReactFace)
- `EMNLP 2025` **EmoAva** · [When Words Smile: Generating Diverse Emotional Facial Expressions from Text](https://aclanthology.org/2025.emnlp-main.1374/) · [Code](https://github.com/walkermitty/emoava) · [Project](https://walkermitty.github.io/EmoAva/)
- `ICASSP 2024` **CoDiffuseGesture** · [Conversational Co-Speech Gesture Generation via Modeling Dialog Intention, Emotion, and Context with Diffusion Models](https://doi.org/10.1109/icassp48485.2024.10448208) · [arXiv](https://arxiv.org/abs/2312.15567)
- `CVPR 2024` **BEAT2** · [EMAGE: Towards Unified Holistic Co-Speech Gesture Generation via Expressive Masked Audio Gesture Modeling](https://doi.org/10.1109/cvpr52733.2024.00115) · [arXiv](https://arxiv.org/abs/2401.00374) · [Code](https://github.com/haiyangliu0/character-policy/blob/main/train_emage_audio.py) · [Data](https://huggingface.co/datasets/haiyangliu0/BEAT2) · [Project](https://pantomatrix.github.io/EMAGE/) · [Demo](https://huggingface.co/spaces/haiyangliu0/EMAGE/)
- `ICASSP 2024` [EmoTalker: Emotionally Editable Talking Face Generation via Diffusion Model](https://doi.org/10.1109/icassp48485.2024.10447505) · [arXiv](https://arxiv.org/abs/2401.08049)
- `CVPR 2024` **AMUSE** · [Emotional Speech-driven 3D Body Animation via Disentangled Latent Diffusion](https://doi.org/10.1109/cvpr52733.2024.00190) · [arXiv](https://arxiv.org/abs/2312.04466) · [Code](https://github.com/kiranchhatre/amuse) · [Project](https://amuse.is.tue.mpg.de/)
- `IEEE TMM 2024` [EmotionGesture: Audio-Driven Diverse Emotional Co-Speech 3D Gesture Generation](https://doi.org/10.1109/tmm.2024.3407692) · [arXiv](https://arxiv.org/abs/2305.18891) · [Code](https://github.com/XingqunQi-lab/EmotionGestures) · [Project](https://xingqunqi-lab.github.io/Emotion-Gesture-Web/)
- `CVPR 2024` [From Audio to Photoreal Embodiment: Synthesizing Humans in Conversations](https://doi.org/10.1109/cvpr52733.2024.00101) · [arXiv](https://arxiv.org/abs/2401.01885) · [Code](https://github.com/facebookresearch/audio2photoreal) · [Project](https://evonneng.github.io/projects/audio2photoreal/index.html)
- `ICCV 2023` [EmoTalk: Speech-Driven Emotional Disentanglement for 3D Face Animation](https://openaccess.thecvf.com/content/ICCV2023/papers/Peng_EmoTalk_Speech-Driven_Emotional_Disentanglement_for_3D_Face_Animation_ICCV_2023_paper.pdf) · [Code](https://github.com/psyai-net/EmoTalk_release) · [Project](https://ziqiaopeng.github.io/emotalk/)
- `SIGGRAPH Asia 2023` **EMOTE** · [Emotional Speech-Driven Animation with Content-Emotion Disentanglement](https://doi.org/10.1145/3610548.3618183) · [arXiv](https://arxiv.org/abs/2306.08990) · [Code](https://github.com/radekd91/inferno) · [Project](https://emote.is.tue.mpg.de/index.html)
- `ECCV 2022` [BEAT: A Large-Scale Semantic and Emotional Multi-Modal Dataset for Conversational Gestures Synthesis](https://doi.org/10.1007/978-3-031-20071-7_36) · [arXiv](https://arxiv.org/abs/2203.05297) · [Project](https://pantomatrix.github.io/BEAT/)
- `CVPR 2022` [Learning to Listen: Modeling Non-Deterministic Dyadic Facial Motion](https://doi.org/10.1109/cvpr52688.2022.01975) · [arXiv](https://arxiv.org/abs/2204.08451) · [Code](https://github.com/evonneng/learning2listen) · [Project](https://evonneng.github.io/learning2listen/)
- `IEEE TMM 2022` [Speech Driven Talking Face Generation From a Single Image and an Emotion Condition](https://doi.org/10.1109/tmm.2021.3099900) · [arXiv](https://arxiv.org/abs/2008.03592) · [Code](https://github.com/eeskimez/emotalkingface)
- `CVPR 2021` [Audio-Driven Emotional Video Portraits](https://doi.org/10.1109/CVPR46437.2021.01386) · [Code](https://github.com/jixinya/EVP) · [Project](https://jixinya.github.io/projects/evp/)
- `ICCV 2021` [Speech Drives Templates: Co-Speech Gesture Synthesis With Learned Templates](https://openaccess.thecvf.com/content/ICCV2021/html/Qian_Speech_Drives_Templates_Co-Speech_Gesture_Synthesis_With_Learned_Templates_ICCV_2021_paper.html) · [Code](https://github.com/ShenhanQian/SpeechDrivesTemplates) · [Project](https://shenhanqian.github.io/sdt)
- `ICCV 2021` [StyleCLIP: Text-Driven Manipulation of StyleGAN Imagery](https://openaccess.thecvf.com/content/ICCV2021/papers/Patashnik_StyleCLIP_Text-Driven_Manipulation_of_StyleGAN_Imagery_ICCV_2021_paper.pdf) · [Code](https://github.com/orpatashnik/StyleCLIP)
- `ECCV 2020` [MEAD: A Large-Scale Audio-Visual Dataset for Emotional Talking-Face Generation](https://doi.org/10.1007/978-3-030-58589-1_42) · [Data](https://github.com/uniBruce/Mead)
- `ECCV 2018` [GANimation: Anatomically-aware Facial Animation from a Single Image](https://openaccess.thecvf.com/content_ECCV_2018/papers/Albert_Pumarola_Anatomically_Coherent_Facial_ECCV_2018_paper.pdf) · [Code](https://github.com/albertpumarola/GANimation)

**Study guide** · [EmoSign](BENCHMARKS.md#study-nx14) · [MEAD](BENCHMARKS.md#study-x25) · [EmoAva](BENCHMARKS.md#study-x57) · [BEAT](BENCHMARKS.md#study-g058) · [MARS](BENCHMARKS.md#study-g070)

[↑ Chapter 4](#sec-4) · [All topics](#index)

<a name="sec-4-6"></a>

### 4.6 Listener reactions in conversation

A listener may nod, wait or look away. How do models represent several plausible reactions without using future speech? · [BibTeX · 10 works](data/by-section/4.6.bib)

- `arXiv 2026` [REACT 2026: The Fourth Multiple Appropriate Facial Reaction Generation Challenge: Personalised MAFRG and Appropriate EEG Reaction Prediction](https://arxiv.org/abs/2606.07935) · [Code](https://github.com/reactmultimodalchallenge/baseline_react2026) · [Project](https://sites.google.com/view/react2026/home)
- `AAAI 2026` **ListenerX** · [VividListener: Expressive and Controllable Listener Dynamics Modeling for Multi-Modal Responsive Interaction](https://doi.org/10.1609/aaai.v40i8.37567) · [arXiv](https://arxiv.org/abs/2504.21718)
- `CVPR 2025` [Diffusion-based Realistic Listening Head Generation via Hybrid Motion Modeling](https://openaccess.thecvf.com/content/CVPR2025/html/Wang_Diffusion-based_Realistic_Listening_Head_Generation_via_Hybrid_Motion_Modeling_CVPR_2025_paper.html) · [Project](https://nuo1wang.github.io/DiffListener/)
- `ACM MM 2025` **MARS** · [REACT 2025: the Third Multiple Appropriate Facial Reaction Generation Challenge](https://doi.org/10.1145/3746027.3762244) · [arXiv](https://arxiv.org/abs/2505.17223) · [Code](https://github.com/reactmultimodalchallenge/baseline_react2025) · [Project](https://sites.google.com/view/react2025)
- `IEEE TVCG 2025` [ReactFace: Online Multiple Appropriate Facial Reaction Generation in Dyadic Interactions](https://doi.org/10.1109/tvcg.2024.3490613) · [arXiv](https://arxiv.org/abs/2305.15748) · [Code](https://github.com/lingjivoo/ReactFace)
- `ICASSP 2024` **CoDiffuseGesture** · [Conversational Co-Speech Gesture Generation via Modeling Dialog Intention, Emotion, and Context with Diffusion Models](https://doi.org/10.1109/icassp48485.2024.10448208) · [arXiv](https://arxiv.org/abs/2312.15567)
- `CVPR 2024` [CustomListener: Text-guided Responsive Interaction for User-friendly Listening Head Generation](https://openaccess.thecvf.com/content/CVPR2024/html/Liu_CustomListener_Text-guided_Responsive_Interaction_for_User-friendly_Listening_Head_Generation_CVPR_2024_paper.html) · [Project](https://customlistener.github.io/)
- `arXiv 2023` [Affective Faces for Goal-Driven Dyadic Communication](https://arxiv.org/abs/2301.10939) · [Code](https://github.com/scottgeng00/realtalk) · [Project](https://realtalk.cs.columbia.edu)
- `ICCV 2023` [Emotional Listener Portrait: Neural Listener Head Generation with Emotion](https://openaccess.thecvf.com/content/ICCV2023/html/Song_Emotional_Listener_Portrait_Neural_Listener_Head_Generation_with_Emotion_ICCV_2023_paper.html)
- `CVPR 2022` [Learning to Listen: Modeling Non-Deterministic Dyadic Facial Motion](https://doi.org/10.1109/cvpr52688.2022.01975) · [arXiv](https://arxiv.org/abs/2204.08451) · [Code](https://github.com/evonneng/learning2listen) · [Project](https://evonneng.github.io/learning2listen/)

**Study guide** · [ListenerX](BENCHMARKS.md#study-g069) · [MARS](BENCHMARKS.md#study-g070)

[↑ Chapter 4](#sec-4) · [All topics](#index)

<a name="sec-4-7"></a>

### 4.7 Empathetic replies across language, voice and avatars

Examine the choice of words, the delivery of a fixed reply and the coordination of a voice with an avatar’s face. · [BibTeX · 36 works](data/by-section/4.7.bib)

- `ACL Findings 2026` [AEQ-Bench: Measuring Empathy of Omni-Modal Large Models](https://aclanthology.org/2026.findings-acl.1813/) · [Data](https://huggingface.co/datasets/gracehuggingface/AEQ-Bench)
- `EMNLP Findings 2026` [ARIA: Affect-Responsive Interaction Alignment for Emotional Support Policies via Implicit Multimodal Affective Feedback](https://aclanthology.org/2026.findings-emnlp.814/)
- `ACM MM 2026` [AuEmoChat: Authentic Emotion Understanding and Rendering for Conversational Speech Synthesis](https://doi.org/10.1145/3767308.3835562) · [arXiv](https://arxiv.org/abs/2607.15755)
- `ICLR 2026` [AUHead: Realistic Emotional Talking Head Generation via Action Units Control](https://proceedings.iclr.cc/paper_files/paper/2026/hash/6e1e1d2e58afe1007da0bb76fac722a0-Abstract-Conference.html) · [arXiv](https://arxiv.org/abs/2602.09534) · [Code](https://github.com/laura990501/AUHead_ICLR)
- `IJCNLP-AACL Findings 2026` [BAEmpEval: A Framework for Probing Large Audio Language Models on Multidimensional Empathetic Response Assessment](https://aclanthology.org/2026.findings-aacl.121/)
- `arXiv 2026` [EmpaAva: An Open-source Agentic 3D-Avatar Empathetic Live Chatbot](https://arxiv.org/abs/2608.04709) · [Code](https://github.com/1114531938/EmpaAva_System)
- `arXiv 2026` [ER-EDF: A Psychology-Grounded Emotion Regulation Framework for Speech Empathetic Dialogue Generation in Large Audio-Language Models](https://arxiv.org/abs/2609.15089) · [Code](https://huggingface.co/AstonJin0619/ER-EDF-code)
- `ACL 2026` [ES4R: Speech Encoding Based on Prepositive Affective Modeling for Empathetic Response Generation](https://doi.org/10.18653/v1/2026.acl-long.1708) · [arXiv](https://arxiv.org/abs/2601.16225) · [Code](https://github.com/Bean0901/ES4R)
- `arXiv 2026` [HumDial-EIBench: A Human-Recorded Multi-Turn Emotional Intelligence Benchmark for Audio Language Models](https://arxiv.org/abs/2604.11594)
- `arXiv 2026` [Janus-Talker: Dual-Route Affective-Cognitive Empathy Understanding for Conversational Speech Synthesis](https://arxiv.org/abs/2612.09697)
- `IEEE TAFFC 2026` [Moodifier: MLLM-Enhanced Emotion-Driven Image Editing](https://doi.org/10.1109/taffc.2026.3745317) · [arXiv](https://arxiv.org/abs/2507.14024)
- `Interspeech 2026` [PRISM: Prosody-Integrated Multi-Agent Reasoning Framework for Empathetic Spoken Dialogue](https://doi.org/10.21437/interspeech.2026-1214) · [arXiv](https://arxiv.org/abs/2606.12902) · [Code](https://github.com/Bxzfrm/PRISM)
- `ACL Findings 2026` [Self-EmoQ: Plutchik-Guided Value-based Planning to Drive Streaming Emotional TTS](https://aclanthology.org/2026.findings-acl.740/) · [Code](https://github.com/sixingdeguo/self-Emo) · [Project](https://sixingdeguo.github.io/EmoQ-page/)
- `arXiv 2026` [Sympatheia: Emotionally Adaptive Voice Assistant with Continuous Affect Conditioning](https://arxiv.org/abs/2606.00851) · [Code](https://github.com/susameddin/sympatheia) · [Data](https://huggingface.co/datasets/susameddin/Sympatheia-18k) · [Model](https://huggingface.co/susameddin/Sympatheia) · [Demo](https://susameddin.github.io/sympatheia/)
- `IEEE TMM 2026` **EMSYNC** · [Video Soundtrack Generation by Aligning Emotions and Temporal Boundaries](https://doi.org/10.1109/tmm.2026.3701535) · [arXiv](https://arxiv.org/abs/2502.10154) · [Code](https://github.com/serkansulun/emsync)
- `ACL Findings 2025` [Chain-Talker: Chain Understanding and Rendering for Empathetic Conversational Speech Synthesis](https://aclanthology.org/2025.findings-acl.101/) · [Code](https://github.com/AI-S2-Lab/Chain-Talker)
- `ACM MM 2025` [E3RG: Building Explicit Emotion-driven Empathetic Response Generation System with Multimodal Large Language Model](https://doi.org/10.1145/3746027.3762029) · [arXiv](https://arxiv.org/abs/2508.12854) · [Code](https://github.com/RH-Lin/E3RG)
- `arXiv 2025` [EASL: Multi-Emotion Guided Semantic Disentanglement for Expressive Sign Language Generation](https://arxiv.org/abs/2511.22135)
- `ICCV 2025` [EmotiCrafter: Text-to-Emotional-Image Generation based on Valence-Arousal Model](https://openaccess.thecvf.com/content/ICCV2025/papers/Dang_EmotiCrafter_Text-to-Emotional-Image_Generation_based_on_Valence-Arousal_Model_ICCV_2025_paper.pdf) · [Code](https://github.com/idvxlab/EmotiCrafter)
- `EMNLP Findings 2025` **FIRES** · [Flexible Thinking for Multimodal Emotional Support Conversation via Reinforcement Learning](https://aclanthology.org/2025.findings-emnlp.70/) · [Code](https://github.com/NUSTM/FIRES)
- `COLING 2025` [From Traits to Empathy: Personality-Aware Multimodal Empathetic Response Generation](https://aclanthology.org/2025.coling-main.598/)
- `arXiv 2025` [LARA-Gen: Enabling Continuous Emotion Control for Music Generation Models via Latent Affective Representation Alignment](https://arxiv.org/abs/2510.05875v3) · [Project](https://anonymous2232330.github.io/laragen-web/) · [Model](https://huggingface.co/LSM571/LARA-Gen)
- `EMNLP Demo 2025` [OpenS2S: Advancing Fully Open-Source End-to-End Empathetic Large Speech Language Model](https://aclanthology.org/2025.emnlp-demos.70/) · [Code](https://github.com/CASIA-LM/OpenS2S) · [Data](https://huggingface.co/datasets/CASIA-LM/OpenS2S_Datasets) · [Project](https://casia-lm.github.io/OpenS2S) · [Model](https://huggingface.co/CASIA-LM/OpenS2S)
- `ACM MM 2025` **MARS** · [REACT 2025: the Third Multiple Appropriate Facial Reaction Generation Challenge](https://doi.org/10.1145/3746027.3762244) · [arXiv](https://arxiv.org/abs/2505.17223) · [Code](https://github.com/reactmultimodalchallenge/baseline_react2025) · [Project](https://sites.google.com/view/react2025)
- `IEEE TMM 2025` **MESC · SMES** · [Towards Multimodal Emotional Support Conversation Systems](https://doi.org/10.1109/TMM.2025.3604951) · [arXiv](https://arxiv.org/abs/2408.03650) · [Code](https://github.com/chuyq/MESC)
- `WWW 2025` **AvaMERG · Empatheia** · [Towards Multimodal Empathetic Response Generation: A Rich Text-Speech-Vision Avatar-based Benchmark](https://doi.org/10.1145/3696410.3714739) · [arXiv](https://arxiv.org/abs/2502.04976) · [Code](https://github.com/AvaMERG/AvaMERG-Pipeline) · [Data](https://huggingface.co/datasets/ZhangHanXD/AvaMERG) · [Project](https://avamerg.github.io/)
- `EMNLP 2024` [BLSP-Emo: Towards Empathetic Large Speech-Language Models](https://aclanthology.org/2024.emnlp-main.1070/) · [Code](https://github.com/cwang621/blsp-emo) · [Model](https://huggingface.co/cwang621/blsp-emo) · [Demo](https://cwang621.github.io/blsp-emo.github.io)
- `ACL Demo 2024` [EmpathyEar: An Open-source Avatar Multimodal Empathetic Chatbot](https://aclanthology.org/2024.acl-demos.7/) · [Code](https://github.com/scofield7419/EmpathyEar)
- `ACL 2024` [STICKERCONV: Generating Multimodal Empathetic Responses from Scratch](https://aclanthology.org/2024.acl-long.417/) · [Code](https://github.com/ZhangYiqun018/StickerConv) · [Data](https://huggingface.co/datasets/NEUDM/StickerConv) · [Project](https://neu-datamining.github.io/StickerConv/)
- `Creative AI Workshop 2022` [An Emotion-based Korean Multimodal Empathetic Dialogue System](https://aclanthology.org/2022.cai-1.3/)
- `Speech Communication 2022` [Emotional voice conversion: Theory, databases and ESD](https://doi.org/10.1016/j.specom.2021.11.006) · [Data](https://hltsingapore.github.io/ESD/download.html) · [Project](https://github.com/HLTSingapore/Emotional-Speech-Data)
- `CVPR 2022` [Learning to Listen: Modeling Non-Deterministic Dyadic Facial Motion](https://doi.org/10.1109/cvpr52688.2022.01975) · [arXiv](https://arxiv.org/abs/2204.08451) · [Code](https://github.com/evonneng/learning2listen) · [Project](https://evonneng.github.io/learning2listen/)
- `CVPR 2021` [Audio-Driven Emotional Video Portraits](https://doi.org/10.1109/CVPR46437.2021.01386) · [Code](https://github.com/jixinya/EVP) · [Project](https://jixinya.github.io/projects/evp/)
- `Interspeech 2021` [Limited Data Emotional Voice Conversion Leveraging Text-to-Speech: Two-stage Sequence-to-Sequence Training](https://doi.org/10.21437/interspeech.2021-781) · [arXiv](https://arxiv.org/abs/2103.16809)
- `ACL-IJCNLP 2021` **ESConv** · [Towards Emotional Support Dialog Systems](https://aclanthology.org/2021.acl-long.269/) · [Code](https://github.com/thu-coai/Emotional-Support-Conversation) · [Data](https://github.com/thu-coai/Emotional-Support-Conversation#data)
- `ACL 2019` **EmpatheticDialogues** · [Towards Empathetic Open-domain Conversation Models: A New Benchmark and Dataset](https://aclanthology.org/P19-1534/) · [Code](https://github.com/facebookresearch/EmpatheticDialogues) · [Data](https://dl.fbaipublicfiles.com/parlai/empatheticdialogues/empatheticdialogues.tar.gz)

**Study guide** · [ESD](BENCHMARKS.md#study-x26) · [MARS](BENCHMARKS.md#study-g070) · [EmpatheticDialogues](BENCHMARKS.md#study-x48) · [ESConv](BENCHMARKS.md#study-x49) · [MESC](BENCHMARKS.md#study-x45) · [AvaMERG](BENCHMARKS.md#study-x44) · [AEQ-Bench](BENCHMARKS.md#study-x32) · [BAEmpEval](BENCHMARKS.md#study-x33) · [HumDial-EIBench](BENCHMARKS.md#study-x40) · [ARIA](BENCHMARKS.md#study-x36)

[↑ Chapter 4](#sec-4) · [All topics](#index)

<a name="sec-5"></a>

## 5. Unified models and systems for affective computing

A colleague hesitates before asking for help. Follow that signal through strategy selection, joint training and spoken replies. The last section traces the reverse direction, where generation supplies evidence for recognition.

<p align="center"><img src="assets/figures/systems.png" width="810" alt="Survey overview of unified models and systems for affective computing"></p>

[§5.1](#sec-5-1) · [§5.2](#sec-5-2) · [§5.3](#sec-5-3) · [§5.4](#sec-5-4) · [BibTeX · 56 works](data/by-section/5.bib) · [All topics](#index)

<a name="sec-5-1"></a>

### 5.1 Multimodal empathetic dialogue and emotional support

Compare support strategies on MESC with the choice and delivery of a reply on AvaMERG. Who judges the response in each case? · [BibTeX · 23 works](data/by-section/5.1.bib)

- `arXiv 2026` [A Multi-Agent Framework with Structured Reasoning and Reflective Refinement for Multimodal Empathetic Response Generation](https://arxiv.org/abs/2604.18988)
- `arXiv 2026` [EmAvatar: Multimodal Empathetic Response Generation via Conflict Resolution and Expressive Guidance](https://arxiv.org/html/2609.38182v1)
- `arXiv 2026` [EmpaAva: An Open-source Agentic 3D-Avatar Empathetic Live Chatbot](https://arxiv.org/abs/2608.04709) · [Code](https://github.com/1114531938/EmpaAva_System)
- `arXiv 2026` [FACES: Fine-grained Gated Semantic Alignment for Multimodal Emotional Support Conversation](https://arxiv.org/abs/2610.20051)
- `AAAI 2026` **MultiMood** · [Reinforce Trustworthiness in Multimodal Emotional Support System](https://doi.org/10.1609/aaai.v40i37.40412) · [arXiv](https://arxiv.org/abs/2511.10011)
- `ACM MM 2025` [E3RG: Building Explicit Emotion-driven Empathetic Response Generation System with Multimodal Large Language Model](https://doi.org/10.1145/3746027.3762029) · [arXiv](https://arxiv.org/abs/2508.12854) · [Code](https://github.com/RH-Lin/E3RG)
- `IEEE TAFFC 2025` [Empathetic Response Generation Through Multi-Modality](https://doi.org/10.1109/TAFFC.2025.3599869)
- `EMNLP Findings 2025` **FIRES** · [Flexible Thinking for Multimodal Emotional Support Conversation via Reinforcement Learning](https://aclanthology.org/2025.findings-emnlp.70/) · [Code](https://github.com/NUSTM/FIRES)
- `COLING 2025` [From Traits to Empathy: Personality-Aware Multimodal Empathetic Response Generation](https://aclanthology.org/2025.coling-main.598/)
- `IEEE TMM 2025` **MESC · SMES** · [Towards Multimodal Emotional Support Conversation Systems](https://doi.org/10.1109/TMM.2025.3604951) · [arXiv](https://arxiv.org/abs/2408.03650) · [Code](https://github.com/chuyq/MESC)
- `WWW 2025` **AvaMERG · Empatheia** · [Towards Multimodal Empathetic Response Generation: A Rich Text-Speech-Vision Avatar-based Benchmark](https://doi.org/10.1145/3696410.3714739) · [arXiv](https://arxiv.org/abs/2502.04976) · [Code](https://github.com/AvaMERG/AvaMERG-Pipeline) · [Data](https://huggingface.co/datasets/ZhangHanXD/AvaMERG) · [Project](https://avamerg.github.io/)
- `ACL Demo 2024` [EmpathyEar: An Open-source Avatar Multimodal Empathetic Chatbot](https://aclanthology.org/2024.acl-demos.7/) · [Code](https://github.com/scofield7419/EmpathyEar)
- `ACL 2024` [Let's Go Real Talk: Spoken Dialogue Model for Face-to-Face Conversation](https://aclanthology.org/2024.acl-long.860/) · [Data](https://huggingface.co/datasets/IVLLab/MultiDialog) · [Project](https://multidialog.github.io/)
- `ACL 2024` [STICKERCONV: Generating Multimodal Empathetic Responses from Scratch](https://aclanthology.org/2024.acl-long.417/) · [Code](https://github.com/ZhangYiqun018/StickerConv) · [Data](https://huggingface.co/datasets/NEUDM/StickerConv) · [Project](https://neu-datamining.github.io/StickerConv/)
- `ACL Findings 2023` [TransESC: Smoothing Emotional Support Conversation via Turn-Level State Transition](https://aclanthology.org/2023.findings-acl.420/) · [Code](https://github.com/circle-hit/TransESC)
- `EMNLP 2022` **MultiESC** · [Improving Multi-turn Emotional Support Dialogue Generation with Lookahead Strategy Planning](https://aclanthology.org/2022.emnlp-main.195/) · [Code](https://github.com/lwgkzl/MultiESC)
- `ACL 2022` [MISC: A Mixed Strategy-Aware Model integrating COMET for Emotional Support Conversation](https://aclanthology.org/2022.acl-long.25/) · [Code](https://github.com/morecry/MISC)
- `ACL-IJCNLP 2021` **ESConv** · [Towards Emotional Support Dialog Systems](https://aclanthology.org/2021.acl-long.269/) · [Code](https://github.com/thu-coai/Emotional-Support-Conversation) · [Data](https://github.com/thu-coai/Emotional-Support-Conversation#data)
- `EMNLP 2020` **EPITOME** · [A Computational Approach to Understanding Empathy Expressed in Text-Based Mental Health Support](https://aclanthology.org/2020.emnlp-main.425/) · [Code](https://github.com/behavioral-data/Empathy-Mental-Health)
- `EMNLP-IJCNLP 2019` [MoEL: Mixture of Empathetic Listeners](https://aclanthology.org/D19-1012/) · [Code](https://github.com/HLTCHKUST/MoEL)
- `ACL 2019` **EmpatheticDialogues** · [Towards Empathetic Open-domain Conversation Models: A New Benchmark and Dataset](https://aclanthology.org/P19-1534/) · [Code](https://github.com/facebookresearch/EmpatheticDialogues) · [Data](https://dl.fbaipublicfiles.com/parlai/empatheticdialogues/empatheticdialogues.tar.gz)
- `AAMAS 2014` [SimSensei Kiosk: A Virtual Human Interviewer for Healthcare Decision Support](https://doi.org/10.65109/mxiv3169)
- `FG 2011` **SEMAINE** · [Come and Have an Emotional Workout with Sensitive Artificial Listeners!](https://doi.org/10.1109/fg.2011.5771472)

**Related background** · [Empathetic dialogue systems: A systematic review of methods, datasets and evaluation framework](https://doi.org/10.1371/journal.pone.0364441)

**Study guide** · [EmpatheticDialogues](BENCHMARKS.md#study-x48) · [ESConv](BENCHMARKS.md#study-x49) · [MESC](BENCHMARKS.md#study-x45) · [MESC-FT](BENCHMARKS.md#study-s029) · [AvaMERG](BENCHMARKS.md#study-x44)

[↑ Chapter 5](#sec-5) · [All topics](#index)

<a name="sec-5-2"></a>

### 5.2 Joint learning across affective tasks

Which tasks share training data, representations or rewards? Look for separate measurements of recognition and response quality. · [BibTeX · 4 works](data/by-section/5.2.bib)

- `Interspeech 2026` [CE-CoT: A Contrastive Empathetic Chain-of-Thought Training Strategy for Improving Emotion Consensus in Empathetic Speech LLMs](https://www.isca-archive.org/interspeech_2026/chen26o_interspeech.pdf)
- `CVPR 2026` [Nano-EmoX: Unifying Multimodal Emotional Intelligence from Perception to Empathy](https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Nano-EmoX_Unifying_Multimodal_Emotional_Intelligence_from_Perception_to_Empathy_CVPR_2026_paper.pdf) · [arXiv](https://arxiv.org/abs/2603.02123) · [Code](https://github.com/waHAHJIAHAO/Nano-EmoX) · [Data](https://huggingface.co/datasets/Jiaha0Hu4ng/EmoWorld-130K) · [Model](https://huggingface.co/Jiaha0Hu4ng/Nano-EmoX)
- `arXiv 2026` [OneEmo: A Unified Multimodal Reasoning Model for Emotion Perception, Understanding, and Interaction](https://arxiv.org/abs/2608.06013) · [Code](https://github.com/waHAHJIAHAO/OneEmo) · [Data](https://huggingface.co/datasets/Jiaha0Hu4ng/EmoWorld-130K) · [Model](https://huggingface.co/Jiaha0Hu4ng/OneEmo) · [Demo](https://huggingface.co/spaces/Jiaha0Hu4ng/OneEmo)
- `arXiv 2026` [RE-LLM: Refining Empathetic Speech-LLM Responses by Integrating Emotion Nuance](https://arxiv.org/abs/2602.10716) · [Code](https://github.com/CHEN-JING-HAN/RE-LLM)

[↑ Chapter 5](#sec-5) · [All topics](#index)

<a name="sec-5-3"></a>

### 5.3 Speech and multimodal foundation models for affective dialogue

Follow vocal cues through speech tokenization, streaming generation and decisions about what an assistant should do. · [BibTeX · 22 works](data/by-section/5.3.bib)

- `ACL Findings 2026` [AEQ-Bench: Measuring Empathy of Omni-Modal Large Models](https://aclanthology.org/2026.findings-acl.1813/) · [Data](https://huggingface.co/datasets/gracehuggingface/AEQ-Bench)
- `IJCNLP-AACL Findings 2026` [BAEmpEval: A Framework for Probing Large Audio Language Models on Multidimensional Empathetic Response Assessment](https://aclanthology.org/2026.findings-aacl.121/)
- `arXiv 2026` [EchoChat: Structured Cognitive Reasoning in Empathetic Spoken Dialogue](https://arxiv.org/abs/2610.04826) · [Data](https://huggingface.co/datasets/ddwang2000/EchoEval) · [Model](https://huggingface.co/ddwang2000/EchoChat)
- `arXiv 2026` [EmoOmni: Bridging Emotional Understanding and Expression in Omni-Modal LLMs](https://arxiv.org/abs/2602.21900)
- `ACL 2026` [ES4R: Speech Encoding Based on Prepositive Affective Modeling for Empathetic Response Generation](https://doi.org/10.18653/v1/2026.acl-long.1708) · [arXiv](https://arxiv.org/abs/2601.16225) · [Code](https://github.com/Bean0901/ES4R)
- `arXiv 2026` [Hear2Act: Benchmarking When Prosody Should Change What an Assistant Does](https://arxiv.org/html/2608.19515v3)
- `arXiv 2026` [JoyAI-Talker: Full-Duplex Speech Interactive Large Model Built for Empathetic Voice Agents](https://arxiv.org/html/2608.01119v1)
- `LREC 2026` [Probing Discrete Speech Tokens of Spoken Language Models](https://aclanthology.org/2026.lrec-1.184/) · [Code](https://github.com/DigitalPhonetics/SpeechTokenProbing)
- `EMNLP Findings 2026` [RelayS2S: Dual-Path Speculative Generation for Real-Time Dialogue](https://aclanthology.org/2026.findings-emnlp.1201/) · [Code](https://github.com/mailong25/relays2s) · [Data](https://huggingface.co/datasets/mailong225/speech_to_speech) · [Model](https://huggingface.co/mailong225/relays2s)
- `ACL 2026` [SAC: Neural Speech Codec with Semantic-Acoustic Dual-Stream Quantization](https://aclanthology.org/2026.acl-long.138/) · [Code](https://github.com/Soul-AILab/SAC) · [Demo](https://sac-codec.github.io/)
- `arXiv 2026` [Sympatheia: Emotionally Adaptive Voice Assistant with Continuous Affect Conditioning](https://arxiv.org/abs/2606.00851) · [Code](https://github.com/susameddin/sympatheia) · [Data](https://huggingface.co/datasets/susameddin/Sympatheia-18k) · [Model](https://huggingface.co/susameddin/Sympatheia) · [Demo](https://susameddin.github.io/sympatheia/)
- `NAACL 2025` [Behavior-SD: Behaviorally Aware Spoken Dialogue Generation with Large Language Models](https://aclanthology.org/2025.naacl-long.484/) · [Code](https://github.com/yhytoto12/Behavior-SD) · [Data](https://huggingface.co/datasets/yhytoto12/behavior-sd) · [Project](https://yhytoto12.github.io/Behavior-SD/)
- `ACL Findings 2025` [Chain-Talker: Chain Understanding and Rendering for Empathetic Conversational Speech Synthesis](https://aclanthology.org/2025.findings-acl.101/) · [Code](https://github.com/AI-S2-Lab/Chain-Talker)
- `arXiv 2025` [EchoMind: An Interrelated Multi-level Benchmark for Evaluating Empathetic Speech Language Models](https://arxiv.org/abs/2510.22758) · [Code](https://github.com/hlt-cuhksz/EchoMind) · [Data](https://huggingface.co/datasets/hlt-cuhksz/EchoMind) · [Project](https://hlt-cuhksz.github.io/EchoMind/)
- `NeurIPS 2025` [OpenOmni: Advancing Open-Source Omnimodal Large Language Models with Progressive Multimodal Alignment and Real-time Emotional Speech Synthesis](https://proceedings.neurips.cc/paper_files/paper/2025/hash/e92381dba235a8309f08ce46376189a9-Abstract-Conference.html) · [Code](https://github.com/RainBowLuoCS/OpenOmni) · [Data](https://huggingface.co/datasets/Tongyi-ConvAI/OpenOmni) · [Model](https://huggingface.co/Tongyi-ConvAI/OpenOmni)
- `EMNLP Demo 2025` [OpenS2S: Advancing Fully Open-Source End-to-End Empathetic Large Speech Language Model](https://aclanthology.org/2025.emnlp-demos.70/) · [Code](https://github.com/CASIA-LM/OpenS2S) · [Data](https://huggingface.co/datasets/CASIA-LM/OpenS2S_Datasets) · [Project](https://casia-lm.github.io/OpenS2S) · [Model](https://huggingface.co/CASIA-LM/OpenS2S)
- `arXiv 2025` [OSUM-EChat: Enhancing End-to-End Empathetic Spoken Chatbot via Understanding-Driven Spoken Dialogue](https://arxiv.org/abs/2508.09600) · [Code](https://github.com/ASLP-lab/OSUM) · [Project](https://aslp-lab.github.io/osum-echat.github.io/) · [Model](https://huggingface.co/ASLP-lab/OSUM-EChat)
- `arXiv 2025` [Qwen2.5-Omni Technical Report](https://arxiv.org/abs/2503.20215) · [Code](https://github.com/QwenLM/Qwen2.5-Omni) · [Project](https://qwenlm.github.io/blog/qwen2.5-omni/) · [Model](https://huggingface.co/Qwen/Qwen2.5-Omni-7B) · [Demo](https://huggingface.co/spaces/Qwen/Qwen2.5-Omni-7B-Demo)
- `arXiv 2025` [Qwen3-Omni Technical Report](https://arxiv.org/abs/2509.17765) · [Code](https://github.com/QwenLM/Qwen3-Omni) · [Model](https://huggingface.co/Qwen/Qwen3-Omni-30B-A3B-Instruct) · [Demo](https://huggingface.co/spaces/Qwen/Qwen3-Omni-Demo)
- `EMNLP Findings 2025` [Seeing is Believing: Emotion-Aware Audio-Visual Language Modeling for Expressive Speech Generation](https://aclanthology.org/2025.findings-emnlp.140/) · [Code](https://github.com/steventan0110/AVLM)
- `ACL 2024` [Let's Go Real Talk: Spoken Dialogue Model for Face-to-Face Conversation](https://aclanthology.org/2024.acl-long.860/) · [Data](https://huggingface.co/datasets/IVLLab/MultiDialog) · [Project](https://multidialog.github.io/)
- `ACL 2024` [RepCodec: A Speech Representation Codec for Speech Tokenization](https://aclanthology.org/2024.acl-long.314/) · [Code](https://github.com/mct10/RepCodec)

**Study guide** · [Behavior-SD](BENCHMARKS.md#study-ns11) · [AEQ-Bench](BENCHMARKS.md#study-x32) · [BAEmpEval](BENCHMARKS.md#study-x33)

[↑ Chapter 5](#sec-5) · [All topics](#index)

<a name="sec-5-4"></a>

### 5.4 Generative methods for affective understanding

Compare recovery of missing inputs, synthesis of rare examples and prediction of future expressions under matched conditions. · [BibTeX · 8 works](data/by-section/5.4.bib)

- `arXiv 2026` [AffectVerse: Emotional World Models for Multimodal Affective Computing](https://arxiv.org/abs/2605.19950)
- `arXiv 2026` [ARGen: Affect-Reinforced Generative Augmentation towards Vision-based Dynamic Emotion Perception](https://arxiv.org/abs/2604.12255)
- `IJCNLP-AACL 2026` **CoRe-KD** · [State-Anchored Complete-View Distillation for Robust Conversational Multimodal Emotion Recognition](https://aclanthology.org/2026.aacl-long.76/)
- `ACL 2024` [Multimodal Prompt Learning with Missing Modalities for Sentiment Analysis and Emotion Recognition](https://aclanthology.org/2024.acl-long.94/) · [Code](https://github.com/zrguo/MPLMM)
- `ICASSP 2023` **IF-MMIN** · [Exploiting modality-invariant feature for robust multimodal emotion recognition with missing modalities](https://doi.org/10.1109/icassp49357.2023.10095836) · [arXiv](https://arxiv.org/abs/2210.15359) · [Code](https://github.com/ZhuoYulang/IF-MMIN)
- `EMNLP 2022` **EMMR** · [Mitigating Inconsistencies in Multimodal Sentiment Analysis under Uncertain Missing Modalities](https://aclanthology.org/2022.emnlp-main.189/) · [Code](https://github.com/JaydenZeng/EMMR)
- `ACL-IJCNLP 2021` **MMIN** · [Missing Modality Imagination Network for Emotion Recognition with Uncertain Missing Modalities](https://aclanthology.org/2021.acl-long.203/) · [Code](https://github.com/AIM3-RUC/MMIN/tree/master)
- `AAAI 2019` **MCTN** · [Found in Translation: Learning Robust Joint Representations by Cyclic Translations between Modalities](https://doi.org/10.1609/aaai.v33i01.33016892) · [arXiv](https://arxiv.org/abs/1812.07809) · [Code](https://github.com/hainow/MCTN)

[↑ Chapter 5](#sec-5) · [All topics](#index)

<a name="sec-6"></a>

## 6. Affective interaction with people

A listener shakes her head while an assistant is still speaking. What can the assistant change now? The answer depends on timing, who else is present and how long the system can use the feedback.

<p align="center"><img src="assets/figures/interaction.png" width="810" alt="Survey overview of affective interaction with people"></p>

[§6.1](#sec-6-1) · [§6.2](#sec-6-2) · [§6.3](#sec-6-3) · [§6.4](#sec-6-4) · [BibTeX · 47 works](data/by-section/6.bib) · [All topics](#index)

<a name="sec-6-1"></a>

### 6.1 Real-time listening and conversational repair

Distinguish a cue to keep talking from an interruption, a correction or an invitation to take the floor. · [BibTeX · 13 works](data/by-section/6.1.bib)

- `arXiv 2026` **Duplex Cue** · [Continue, Adapt, or Yield: In-Turn Adaptation to Overlapping Speech in Full-Duplex Agents](https://arxiv.org/abs/2609.13117)
- `VRST 2026` [Listening and Mirroring: The Effects of Verbal Attunement and Behavioral Mimicry on Social and Empathic Perceptions of Embodied AI Agents in VR](https://doi.org/10.1145/3822517.3848722) · [arXiv](https://arxiv.org/abs/2609.27246) · [Data](https://zenodo.org/records/22307230)
- `EMNLP 2026` [Multi-Faceted Interactivity Alignment in Full-Duplex Speech Models](https://aclanthology.org/2026.emnlp-main.2331/) · [Model](https://huggingface.co/kyutai/moshika-rl-seamless)
- `ACL 2026` [Open Your Model's Eyes: Video and Context-Aware Multimodal Backchannel Prediction](https://aclanthology.org/2026.acl-long.171/)
- `LUHME 2026` [Reading Between the Turns: User Repair as a Context-Dependent Signal of Breakdown and Recovery in Multi-Turn LLM Assistants](https://aclanthology.org/2026.luhme-1.3/) · [Project](https://github.com/mainlp/reading-between-the-turns)
- `arXiv 2026` [Resonant Minds: Closed-Loop Social Avatars with Theory of Mind](https://arxiv.org/abs/2606.05896)
- `arXiv 2026` [VideoFDB: Evaluating Full-Duplex Vision-Speech Capabilities in Conversational Agents](https://arxiv.org/abs/2605.30256)
- `ACL 2025` [Predicting Turn-Taking and Backchannel in Human-Machine Conversations Using Linguistic, Acoustic, and Visual Signals](https://aclanthology.org/2025.acl-long.743/) · [Code](https://github.com/Linyx1125/MM-F2F) · [Data](https://github.com/Linyx1125/MM-F2F/blob/master/dataset/README.md)
- `NAACL 2025` [Yeah, Un, Oh: Continuous and Real-time Backchannel Prediction with Fine-tuning of Voice Activity Projection](https://aclanthology.org/2025.naacl-long.367/)
- `arXiv 2024` [Moshi: a speech-text foundation model for real-time dialogue](https://arxiv.org/abs/2410.00037) · [Code](https://github.com/kyutai-labs/moshi) · [Model](https://huggingface.co/collections/kyutai/moshi-v01-release-66eaeaf3302bef6bd9ad7acd)
- `SIGDIAL 2022` [How Much Does Prosody Help Turn-taking? Investigations using Voice Activity Projection Models](https://aclanthology.org/2022.sigdial-1.51/) · [Code](https://github.com/ErikEkstedt/conv_ssl) · [Demo](https://erikekstedt.github.io/conv_ssl/)
- `PACM HCI 2021` [My Bad! Repairing Intelligent Voice Assistant Errors Improves Interaction](https://doi.org/10.1145/3449101)
- `IVA 2007` **Rapport Agent** · [Creating Rapport with Virtual Agents](https://doi.org/10.1007/978-3-540-74997-4_12)

**Study guide** · [Duplex Cue](BENCHMARKS.md#study-s051) · [Voice repair](BENCHMARKS.md#study-nx19)

[↑ Chapter 6](#sec-6) · [All topics](#index)

<a name="sec-6-2"></a>

### 6.2 Participation in multiparty conversations

Separate the next speaker, the intended addressee and the person who could benefit from support. · [BibTeX · 7 works](data/by-section/6.2.bib)

- `arXiv 2026` [Duplex-MPE: Benchmarking Multi-Party Interaction in Full-Duplex Dialogue](https://arxiv.org/html/2609.31948v2)
- `Interspeech 2026` [MuVAP: Multimodal Multiparty Voice Activity Projection for Turn-taking Prediction in the wild](https://doi.org/10.21437/interspeech.2026-1381) · [arXiv](https://arxiv.org/abs/2606.16731) · [Code](https://github.com/Haotian-Qi/MuVAP) · [Model](https://huggingface.co/Haotian-Qi/MuVAP) · [Demo](https://interspeech2026anonymous-eng.github.io/demo/)
- `IJCNLP-AACL Findings 2026` [RESCUE-BENCH: Towards Relation-Aware Multi-Party Emotional Support Conversation Systems](https://aclanthology.org/2026.findings-aacl.76/) · [Code](https://github.com/Tomsawyerhu/RESCUE-bench) · [Data](https://huggingface.co/datasets/tomhu/relation_therapy)
- `arXiv 2026` **LookAway** · [Who Is Talking to the Agent? LLMs in Multi-User 3D Virtual Environments](https://arxiv.org/abs/2610.07732) · [Code](https://github.com/m7md2216/LLMs-in-Multi-User-3D-Virtual-Environments)
- `IWSDS 2025` [An LLM Benchmark for Addressee Recognition in Multi-modal Multi-party Dialogue](https://aclanthology.org/2025.iwsds-1.36/)
- `ACM THRI 2019` [Empathic Robot for Group Learning: A Field Study](https://doi.org/10.1145/3300188)
- `SIGDIAL 2011` [Multiparty Turn Taking in Situated Dialog: Study, Lessons, and Directions](https://aclanthology.org/W11-2013/)

**Study guide** · [Addressee recognition](BENCHMARKS.md#study-ns21) · [Duplex-MPE](BENCHMARKS.md#study-s017) · [RESCUE-Bench](BENCHMARKS.md#study-x35)

[↑ Chapter 6](#sec-6) · [All topics](#index)

<a name="sec-6-3"></a>

### 6.3 Embodied interaction and physical context

Examine how motion, distance, touch, sound and physiological feedback change a physical encounter. · [BibTeX · 12 works](data/by-section/6.3.bib)

- `arXiv 2026` **BCMI** · [A Minimalist Brain-Computer Musical Interface for Real-Time Emotion-Driven Sonification: System Design and Preliminary Evaluation](https://arxiv.org/abs/2606.01473)
- `APSIPA ASC · accepted 2026` **AffectLoop** · [Closing the Affective Loop: Multimodal Speaker-Listener Emotion-Dynamics-Aware Empathetic Social Robots](https://arxiv.org/html/2608.16686v1)
- `arXiv 2026` [MindMelody: A Closed-Loop EEG-Driven System for Personalized Music Intervention](https://arxiv.org/abs/2605.01235)
- `HAI 2026` **Haru gestures** · [Rhythmic-Semantic Co-Speech Gestures for Emotional Dialogue in Robots](https://doi.org/10.1145/3841580.3845664) · [arXiv](https://arxiv.org/abs/2611.13472)
- `arXiv 2026` [RobotEQ 3.0: Towards Personalized Social Proactive Intelligence in Embodied Agents](https://arxiv.org/abs/2609.36618) · [Data](https://huggingface.co/datasets/Tongji-Emotion/RobotEQ3.0)
- `arXiv 2026` [RobotEQ-Video: A Video-Centric Benchmark for Social Proactive Intelligence with World-State Taxonomy](https://arxiv.org/abs/2609.21371) · [Data](https://huggingface.co/datasets/Tongji-Emotion/Robot-EQ-Video)
- `arXiv 2026` [RobotEQ: Towards Social Proactive Intelligence in Embodied Agents](https://arxiv.org/abs/2605.06234) · [Data](https://huggingface.co/datasets/Tongji-Emotion/Robot-EQ)
- `IEEE TAFFC 2026` [Touch and Tell: Multimodal Decoding of Human Emotions and Social Gestures for Robots](https://doi.org/10.1109/taffc.2026.3727676) · [arXiv](https://arxiv.org/abs/2412.03300) · [Code](https://github.com/qiaoqiao2323/Convey-emotion)
- `arXiv 2025` [Touch Speaks, Sound Feels: A Multimodal Approach to Affective and Social Touch from Robots to Humans](https://arxiv.org/abs/2508.07839)
- `Scientific Data 2024` [Physiological data for affective computing in HRI with anthropomorphic service robots: the AFFECT-HRI data set](https://doi.org/10.1038/s41597-024-03128-z) · [Data](https://zenodo.org/records/10422259)
- `HRI 2014` [Adaptive Emotional Expression in Robot-Child Interaction](https://doi.org/10.1145/2559636.2559663)
- `IJHCS 2003` **Kismet** · [Emotion and sociable humanoid robots](https://doi.org/10.1016/s1071-5819(03)00018-1)

**Related background** · [Empathy in Virtual Agents and Robots](https://doi.org/10.1145/2912150) · [Affective Computing Approaches in Child–Robot Interaction: A Systematic Review and Taxonomy](https://doi.org/10.3390/s26185721)

**Study guide** · [AffectLoop](BENCHMARKS.md#study-s021) · [MindMelody](BENCHMARKS.md#study-s067)

[↑ Chapter 6](#sec-6) · [All topics](#index)

<a name="sec-6-4"></a>

### 6.4 Learning from reactions across turns and sessions

Compare recorded feedback, simulated preferences and reports from people who return for another conversation. · [BibTeX · 18 works](data/by-section/6.4.bib)

- `EMNLP 2026` [Anticipating User Interpretations in Emotional Support Conversations via Inference-Time User-Side Simulation](https://aclanthology.org/2026.emnlp-main.207/)
- `EMNLP Findings 2026` [ARIA: Affect-Responsive Interaction Alignment for Emotional Support Policies via Implicit Multimodal Affective Feedback](https://aclanthology.org/2026.findings-emnlp.814/)
- `APSIPA ASC · accepted 2026` **AffectLoop** · [Closing the Affective Loop: Multimodal Speaker-Listener Emotion-Dynamics-Aware Empathetic Social Robots](https://arxiv.org/html/2608.16686v1)
- `arXiv 2026` [Do Empathy Rewards Reflect Real Users?](https://arxiv.org/abs/2612.12758)
- `arXiv 2026` [Dual-Loop Self-Evolution via Verifiable Emotion Feedback for Multi-Turn Empathetic Dialogue](https://arxiv.org/html/2608.10626v1)
- `ACL 2026` [EmoHarbor: Evaluating Personalized Emotional Support by Simulating the User's Internal World](https://aclanthology.org/2026.acl-long.53/) · [Code](https://github.com/kaedeharakazuha678/EmoHarbor-25)
- `ACM THRI 2026` [Fostering Emotional Engagement and Sustained Interaction in Care Homes Through Empathetic Human-Robot Conversation](https://doi.org/10.1145/3840294)
- `arXiv 2026` [MemCtrl: Do users have control over their agent's memory?](https://arxiv.org/abs/2612.16892) · [Code](https://github.com/ethz-spylab/memctrl) · [Data](https://github.com/ethz-spylab/memctrl/tree/main/data)
- `arXiv 2026` [MindMelody: A Closed-Loop EEG-Driven System for Personalized Music Intervention](https://arxiv.org/abs/2605.01235)
- `arXiv 2026` [PAIR: Perceptual Affective Inference and Regulation in a Real-Time Multimodal Conversational Agent](https://arxiv.org/abs/2610.07523)
- `arXiv 2025` [The Effect of Empathic Expression Levels in Virtual Human Interaction: A Controlled Experiment](https://arxiv.org/pdf/2512.20221)
- `ACL Findings 2024` [EmpathicStories++: A Multimodal Dataset for Empathy Towards Personal Experiences](https://aclanthology.org/2024.findings-acl.268/) · [Data](https://mitmedialab.github.io/empathic-stories-multimodal/)
- `NAACL 2024` [Modeling Empathetic Alignment in Conversation](https://aclanthology.org/2024.naacl-long.172/) · [Code](https://github.com/jessicayjm/modeling_empathy_alignment)
- `BEA 2024` [Using Adaptive Empathetic Responses for Teaching English](https://aclanthology.org/2024.bea-1.4/) · [Code](https://github.com/siyan-sylvia-li/adaptive_empathetic_BEA2024) · [Data](https://github.com/siyan-sylvia-li/adaptive_empathetic_BEA2024/tree/main/audio_emotion_data)
- `ACM THRI 2022` [Toward Personalized Affect-Aware Socially Assistive Robot Tutors for Long-Term Interventions with Children with Autism](https://doi.org/10.1145/3526111)
- `Science Robotics 2018` [Personalized Machine Learning for Robot Perception of Affect and Engagement in Autism Therapy](https://doi.org/10.1126/scirobotics.aao6760)
- `Computers in Human Behavior 2014` [It's only a computer: Virtual humans increase willingness to disclose](https://doi.org/10.1016/j.chb.2014.04.043)
- `IVA 2007` **Rapport Agent** · [Creating Rapport with Virtual Agents](https://doi.org/10.1007/978-3-540-74997-4_12)

**Study guide** · [AffectLoop](BENCHMARKS.md#study-s021) · [MindMelody](BENCHMARKS.md#study-s067) · [ARIA](BENCHMARKS.md#study-x36) · [EmoHarbor](BENCHMARKS.md#study-x34) · [PAIR](BENCHMARKS.md#study-x46) · [MemCtrl](BENCHMARKS.md#study-nx22)

[↑ Chapter 6](#sec-6) · [All topics](#index)

<a name="sec-7"></a>

## 7. Future directions and responsible use

These studies motivate research questions about correction, access, consent and lasting effects. The corresponding tests proposed in the survey are distinct from the studies listed here.

<p align="center"><img src="assets/figures/future.png" width="810" alt="Survey overview of future directions and responsible use"></p>

[§7.1](#sec-7-1) · [§7.2](#sec-7-2) · [§7.3](#sec-7-3) · [§7.4](#sec-7-4) · [BibTeX · 15 works](data/by-section/7.bib) · [All topics](#index)

<a name="sec-7-1"></a>

### 7.1 Revising an interpretation

After a correction, what should change in the system’s next action and in its memory of the encounter? · [BibTeX · 3 works](data/by-section/7.1.bib)

- `EMNLP Findings 2026` [ARIA: Affect-Responsive Interaction Alignment for Emotional Support Policies via Implicit Multimodal Affective Feedback](https://aclanthology.org/2026.findings-emnlp.814/)
- `arXiv 2026` [MindMelody: A Closed-Loop EEG-Driven System for Personalized Music Intervention](https://arxiv.org/abs/2605.01235)
- `arXiv 2026` [PAIR: Perceptual Affective Inference and Regulation in a Real-Time Multimodal Conversational Agent](https://arxiv.org/abs/2610.07523)

**Study guide** · [MindMelody](BENCHMARKS.md#study-s067) · [ARIA](BENCHMARKS.md#study-x36) · [PAIR](BENCHMARKS.md#study-x46)

[↑ Chapter 7](#sec-7) · [All topics](#index)

<a name="sec-7-2"></a>

### 7.2 Multilingual and accessible expression

Which emotional or social cues survive translation, signing, audio description and accessible interfaces? · [BibTeX · 5 works](data/by-section/7.2.bib)

- `ACL 2026` [Tears or Cheers? Benchmarking LLMs via Culturally Elicited Distinct Affective Responses](https://aclanthology.org/2026.acl-long.1769/) · [Code](https://github.com/MindIntLab-HFUT/CEDAR) · [Data](https://github.com/MindIntLab-HFUT/CEDAR/tree/main/data)
- `EMNLP 2026` [UniMER: Multilingual Multimodal Emotion Recognition with Prototype-Guided Attention Pooling](https://aclanthology.org/2026.emnlp-main.1611/)
- `ACL Findings 2025` **AkaCE** · [Akan Cinematic Emotions (ACE): A Multimodal Multi-party Dataset for Emotion Recognition in Movie Dialogues](https://aclanthology.org/2025.findings-acl.510/)
- `EMNLP 2025` [What You See is What You Ask: Evaluating Audio Descriptions](https://aclanthology.org/2025.emnlp-main.1199/) · [Data](https://katha-ai.github.io/projects/adqa/assets/ADQA_public_cmdad.csv) · [Project](https://katha-ai.github.io/projects/adqa/)
- `ASSETS 2024` [Accessible Nonverbal Cues to Support Conversations in VR for Blind and Low Vision People](https://doi.org/10.1145/3663548.3675663)

**Study guide** · [AkaCE](BENCHMARKS.md#study-x61)

[↑ Chapter 7](#sec-7) · [All topics](#index)

<a name="sec-7-3"></a>

### 7.3 Participation in groups

How does a change in who is present affect whether an assistant should intervene or disclose information? · [BibTeX · 4 works](data/by-section/7.3.bib)

- `IJCNLP-AACL Findings 2026` [RESCUE-BENCH: Towards Relation-Aware Multi-Party Emotional Support Conversation Systems](https://aclanthology.org/2026.findings-aacl.76/) · [Code](https://github.com/Tomsawyerhu/RESCUE-bench) · [Data](https://huggingface.co/datasets/tomhu/relation_therapy)
- `IEEE TAFFC 2026` [Touch and Tell: Multimodal Decoding of Human Emotions and Social Gestures for Robots](https://doi.org/10.1109/taffc.2026.3727676) · [arXiv](https://arxiv.org/abs/2412.03300) · [Code](https://github.com/qiaoqiao2323/Convey-emotion)
- `arXiv 2025` [Touch Speaks, Sound Feels: A Multimodal Approach to Affective and Social Touch from Robots to Humans](https://arxiv.org/abs/2508.07839)
- `ACM THRI 2019` [Empathic Robot for Group Learning: A Field Study](https://doi.org/10.1145/3300188)

**Study guide** · [RESCUE-Bench](BENCHMARKS.md#study-x35)

[↑ Chapter 7](#sec-7) · [All topics](#index)

<a name="sec-7-4"></a>

### 7.4 Longer-term consequences

Which studies can distinguish immediate agreement from later outcomes for the people involved? · [BibTeX · 3 works](data/by-section/7.4.bib)

- `EMNLP 2026` [Affective Context Amplifies Sycophancy in LLM Responses](https://aclanthology.org/2026.emnlp-main.1184/)
- `arXiv 2025` [How AI and Human Behaviors Shape Psychosocial Effects of Extended Chatbot Use: A Longitudinal Randomized Controlled Study](https://arxiv.org/abs/2503.17473)
- `ACM THRI 2024` [Robots as Mental Well-being Coaches: Design and Ethical Recommendations](https://doi.org/10.1145/3643457)

[↑ Chapter 7](#sec-7) · [All topics](#index)

<a name="citation"></a>

## Citation

Please cite the original studies you use. Choose a [chapter or subsection](BIBLIOGRAPHY.md) or use the [full bibliography](data/references.bib) for one entry per work. The companion survey is a working manuscript. Its [reading guide](SURVEY.md) links to the UniCAE research series for publication updates.

## Contributions and acknowledgments

We welcome missing papers, corrections and links to official releases. See [how to contribute](CONTRIBUTING.md). Each linked project retains its own license and access conditions.

The layout draws inspiration from [Awesome Video World Models](https://github.com/vid-gen/awesome-video-world-model), [Awesome MCoT](https://github.com/yaotingwangofficial/Awesome-MCoT) and [Awesome AVI](https://github.com/JavisVerse/Awesome-AVI).

[Back to top](#top)
