// Edit this file to update the site. Empty strings / empty lists hide the matching item.
// Put images in assets/ (e.g. assets/photo.jpg, assets/thumbs/vcm.png) and reference them below.
window.SITE = {
  name: 'Suhyun Ahn',
  role: 'Ph.D. candidate',
  affiliation: { text: 'School of Computing, KAIST', url: 'https://cs.kaist.ac.kr' },
  lab: { text: 'CGV Lab', url: 'https://cgv.kaist.ac.kr/' },
  advisor: { text: 'Prof. Jinah Park', url: 'https://scholar.google.com/citations?user=cys-jlsAAAAJ&hl=en' },
  photo: 'assets/photo.jpg',   // Empty = initials circle.
  tagline: 'I develop generative models that capture, control, and predict anatomical variation in 3D medical images.',
  bio: [   // HTML allowed (links, <strong>).
    'My research focuses on 3D medical imaging, where complex geometric structures, heterogeneous observations, and temporal dynamics pose unique challenges to generative models. I explore geometry-aware conditioning, pretrained representation transfer, and continuous-time generative modeling, alongside evaluation methods that reveal limitations beyond conventional measures of image fidelity. I am particularly interested in what pretrained models have learned, which capabilities should be retained, and how to extend them to new tasks and data domains.',
    'Beyond medical imaging, I investigate how spatial understanding and geometric representations can enable more precise control over image and video generation. Part of my research is carried out within the <a href="https://sstdv-project.github.io/en/" target="_blank" rel="noopener">SSTDV project</a>, a collaboration on synthetic spatio-temporal data generation and evaluation.'
  ],
  links: { email: 'ahn.ssu@kaist.ac.kr', scholar: 'https://scholar.google.com/citations?user=J-VtmP4AAAAJ', github: 'https://github.com/Ahn-Ssu', linkedin: 'https://www.linkedin.com/in/suhyun-ahn-5583ab279/', dblp: '', cv: '' },
  updated: 'January 2027',

  // A paper with  slug: 'vcm'  gets a [ Project ] link to projectBase + 'vcm/'.
  // Create that page with tools/new_paper.py (see CLAUDE.md).
  projectBase: 'https://ahn-ssu.github.io/',

  // Newest first. One short sentence each. date: 'Dec 2026', or just the year if the month is unknown.
  // Link a paper on this page with <a href="#pub-ID">.
  news: [
    { date: 'Dec 2026', html: '<a href="#pub-fomo25">FOMO25 challenge findings</a> accepted to Medical Image Analysis.' },
    { date: 'Dec 2026', html: '<a href="#pub-meshctrl">MeshCtrl</a> has been accepted to AAAI 2027 (Main Technical Track, 13.2% acceptance rate).' },
    { date: 'Oct 2026', html: 'Our team won <b>1st place</b> in the FOMO26 Open Track at MICCAI 2026 (<a href="https://fomo26.github.io/results/" target="_blank" rel="noopener">results</a>, <a href="https://cs.kaist.ac.kr/board/view?bbs_id=news&bbs_sn=11920&menu=83" target="_blank" rel="noopener">KAIST news</a>).' },
    { date: 'Sep 2026', html: 'Our work on <a href="#pub-rethinking">synthetic MRI evaluation</a> received an oral presentation and <b>Best Paper Finalist</b> recognition at BISCUIT, ECCV 2026.' },
    { date: '2026', html: 'Our work on <a href="#pub-ojsp">vision foundation models</a> was published in IEEE OJSP.' },
    { date: '2026', html: 'Our work on <a href="#pub-shape-guided">intracranial aneurysm segmentation</a> was accepted to ISBI 2026 as an oral presentation.' },
    { date: 'Oct 2025', html: 'Our work on <a href="#pub-trust">biological trustworthiness of generative models</a> received the <b>Best Paper Award</b> at BISCUIT, ICCV 2025 (<a href="https://cs.kaist.ac.kr/board/view?bbs_id=news&bbs_sn=11622&menu=83" target="_blank" rel="noopener">KAIST news</a>).' },
    { date: '2025', html: '<a href="#pub-brainode">BrainODE</a> accepted to NeurIPS 2025.' }
  ],

  newsFirst: 5,   // Items shown before "Show All News".

  // Research themes. `papers` lists the `id`s of entries in pubs / preprints.
  // tag + color: shown as a colored tag on every paper listed in `papers` (colors: Apple system indigo, pink, teal, orange).
  research: [
    { title: 'Controllable Generation', tag: 'Generation', color: '#6155F5', text: 'Steering pretrained 3D diffusion models with volumetric and mesh conditions.', papers: ['meshctrl', 'vcm'] },
    { title: 'Longitudinal Dynamics', tag: 'Dynamics', color: '#FF2D55', text: 'Modeling how brain anatomy changes with age and disease.', papers: ['brainode', 'lvnet', 'perinet'] },
    { title: 'Trustworthy Evaluation', tag: 'Evaluation', color: '#00C3D0', text: 'Testing whether synthetic images are anatomically and biologically right, not only realistic.', papers: ['rethinking', 'trust'] },
    { title: 'Foundation Models for 3D', tag: 'Foundation', color: '#FF8D28', text: 'Adapting and pretraining foundation models for volumetric medical images.', papers: ['meshctrl', 'vcm', 'ojsp', 'sam3x', 'fomo25', 'labeleff'] }
  ],

  awards: [
    { year: 2026, title: '1st place, Open Track', where: 'FOMO26 Challenge at MICCAI 2026', note: 'Team CGVision', url: 'https://fomo26.github.io/results/', cert: 'assets/certs/fomo26-open-1st.pdf' },
    { year: 2025, title: 'Best Paper Award', where: '1st BISCUIT Workshop at ICCV 2025', note: 'Are Medical Image Generative Models Biologically Trustworthy?' }
  ],

  // Reviewing roles only (venue and year). Never list paper IDs, reviews or scores. Leave empty to hide the section.
  service: ['CVPR 2027', 'AAAI 2027', 'NeurIPS 2026', 'MICCAI 2026', 'ECCV 2026', 'MICCAI 2025'],

  // id: short key. name: short label for the Research section. selected: true = shown first.
  // tldr: one plain sentence; leave out if unsure. bib: fields for the Copy BibTeX button (type defaults to inproceedings).
  // "*" after a name = equal contribution. '…' renders as "et al." (fill in when known).
  // figs: pictures to swipe through: src, cap (short, shown below), alt (description), still (for reduced motion), print (shown in PDF instead of the first).
  // Use 3:2 pictures about 1056x704. links keys: paper, arxiv, code, project, video, poster.
  pubs: [
    {
      id: 'meshctrl', name: 'MeshCtrl', selected: true,
      tldr: 'Uses anatomical surface meshes, a compact alternative to dense voxel conditions, to steer a 3D diffusion model.',
      bib: { booktitle: 'Proceedings of the AAAI Conference on Artificial Intelligence', year: 2027 },
      title: 'MeshCtrl: A Mesh-conditioned Control for 3D Medical Image Diffusion Models',
      authors: ['Suhyun Ahn*', 'Hyunjun Park*', 'Wonjung Park*', 'Woojin Na', 'Jinah Park'],
      equal: true,
      venue: 'AAAI 2027', short: 'AAAI 2027', figs: [
        { src: 'assets/figs/meshctrl-1.jpg', cap: 'Edit the mesh, the MRI follows', alt: 'Top: MRI with its original cortical mesh. Bottom: MRI generated after reshaping the mesh into a sphere or adding a local bump.' },
        { src: 'assets/figs/meshctrl-2.jpg', cap: 'Surface error by method', alt: 'Signed surface error of cortex, ventricle and hippocampus for four conditioning methods. Paler is closer to the target.' },
        { src: 'assets/figs/meshctrl-3.jpg', cap: 'Pipeline', alt: 'MeshCtrl pipeline' }
      ],
      tags: [],
      links: { project: 'https://hjpark02.github.io/MeshCtrl/', code: 'https://github.com/hjpark02/MeshCtrl' }   // hosted under Hyunjun Park's account, so set directly (no slug)
    },
    {
      id: 'rethinking', name: 'Rethinking Synthetic MRI Evaluation', selected: true,
      tldr: 'Judges each synthetic scan on two separate axes, image and anatomical fidelity, exposing failures that a single score hides.',
      bib: { booktitle: '2nd BISCUIT Workshop at ECCV', year: 2026 },
      title: 'Rethinking Synthetic Brain MRI Evaluation with Decoupled Image and Anatomical Fidelity',
      authors: ['Suhyun Ahn', 'Wonjung Park', 'Woojin Na', 'Jinah Park'],
      venue: '2nd BISCUIT Workshop at ECCV 2026', short: 'ECCVW 2026', figs: [
        { src: 'assets/figs/rethinking-1.jpg', cap: 'Warped anatomy and saliency', alt: 'Top: real anatomy warped step by step. Middle: saliency of the anatomy discriminator. Bottom: its confidence that the scan is real.' },
        { src: 'assets/figs/rethinking-2.jpg', cap: 'Two-axis evaluation', alt: 'Evaluation plane with image fidelity and anatomical fidelity as separate axes' }
      ],
      tags: [{ text: 'Oral', kind: 'oral' }, { text: 'Best Paper Finalist', kind: 'candidate' }],
      links: { paper: 'https://openreview.net/forum?id=qIwzNeIpEC', poster: 'assets/posters/rethinking.pdf' }
    },
    {
      id: 'ojsp', name: 'Vision Foundation Models',
      tldr: 'Studies how well six 2D vision foundation models transfer to 3D medical segmentation under four adaptation strategies.',
      bib: { type: 'article', journal: 'IEEE Open Journal of Signal Processing', volume: 7, pages: '82--90', year: 2026, doi: '10.1109/OJSP.2025.3650437' },
      title: 'Adaptability of Vision Foundation Models for 3D Medical Image Segmentation',
      authors: ['Suhyun Ahn', 'Donggyu Lee', 'Jinah Park'],
      venue: 'IEEE Open Journal of Signal Processing (presented at ICASSP 2026)', short: 'OJSP 2026', figs: [
        { src: 'assets/figs/ojsp-2.jpg', cap: 'Features after adaptation', alt: 'PCA of DINOv2 features on four datasets: frozen, fully fine-tuned and LoRA' },
        { src: 'assets/figs/ojsp-1.jpg', cap: 'Pipeline', alt: 'A 2D vision foundation model with a 3D decoder' }
      ],
      tags: [],
      links: { paper: 'https://doi.org/10.1109/OJSP.2025.3650437', poster: 'assets/posters/ojsp.pdf' }
    },
    {
      id: 'shape-guided', name: 'Shape-Guided SSL',
      tldr: 'Grows synthetic aneurysms on vessels, so that models learn aneurysm shape without dense labels.',
      bib: { booktitle: '2026 IEEE 23rd International Symposium on Biomedical Imaging (ISBI)', pages: '1--5', year: 2026, doi: '10.1109/ISBI61048.2026.11515789' },
      title: 'Shape-Guided Self-Supervised Learning for Intracranial Aneurysm Segmentation',
      authors: ['Woohyun Jeong', 'Suhyun Ahn', 'Jinah Park'],
      venue: 'ISBI 2026', short: 'ISBI 2026', figs: [
        { src: 'assets/figs/shape-1.jpg', cap: 'Comparison with baselines', alt: 'Segmented aneurysms in red for training from scratch, autoencoding, classification, ours and the ground truth. Rows 1 and 2 use 1,024 points, row 3 uses 2,048.' },
        { src: 'assets/thumbs/shape-guided.png', cap: 'Synthetic aneurysm growth', alt: 'Pipeline that deforms healthy vessels into synthetic aneurysms' }
      ],
      tags: [{ text: 'Oral', kind: 'oral' }],
      links: { paper: 'https://doi.org/10.1109/ISBI61048.2026.11515789', code: 'https://github.com/moyamung/SG-SSL' }
    },
    {
      id: 'fomo25', name: 'FOMO25 Findings',
      tldr: 'Compares 19 models from 16 teams: self-supervised pretraining helps on clinical brain MRI, while more scale does not reliably help.',
      bib: { type: 'article', journal: 'Medical Image Analysis', year: 2026, note: 'Accepted. arXiv:2604.11679', authors: [
        'Asbjørn Munk', 'Stefano Cerri', 'Vardan Nersesjan', 'Christian Hedeager Krag', 'Jakob Ambsdorf', 'Pablo Rocamora García', 'Julia Machnio', 'Peirong Liu', 'Suhyun Ahn', 'Nasrin Akbari', 'Yasmina Al Khalil', 'Kimberly Amador', 'Sina Amirrajab', 'Tal Arbel', 'Meritxell Bach Cuadra', 'Ujjwal Baid', 'Bhakti Baheti', 'Jaume Banus', 'Kamil Barbierik', 'Christoph Brune', 'Yansong Bu', 'Baptiste Callard', 'Yuhan Chen', 'Cornelius Crijnen', 'Corentin Dancette', 'Peter Drotar', 'Prasad Dutande', 'Nils D. Forkert', 'Saurabh Garg', 'Jakub Gazda', 'Matej Gazda', 'Benoît Gérin', 'Partha Ghosh', 'Weikang Gong', 'Pedro M. Gordaliza', 'Sam Hashemi', 'Tobias Heimann', 'Fucang Jia', 'Jiexin Jiang', 'Emily Kaczmarek', 'Chris Kang', 'Seung Kwan Kang', 'Mohammad Khazaei', 'Julien Khlaut', 'Petros Koutsouvelis', 'Jae Sung Lee', 'Yuchong Li', 'Mengye Lyu', 'Mingchen Ma', 'Anant Madabhushi', 'Klaus H. Maier-Hein', 'Pierre Manceron', 'Andrés Martínez Mora', 'Moona Mazher', 'Felix Meister', 'Nataliia Molchanova', 'Steven A. Niederer', 'Leonard Nürnberg', 'Jinah Park', 'Abdul Qayyum', 'Jonas Richiardi', 'Antoine Saporta', 'Branislav Setlak', 'Ning Shen', 'Justin Szeto', 'Constantin Ulrich', 'Puru Vaish', 'Vibujithan Vigneshwaran', 'Leroy Volmer', 'Zihao Wang', 'Siqi Wei', 'Anthony Winder', 'Jelmer M. Wolterink', 'Maxence Wynen', 'Chang Yang', 'Si Young Yie', 'Mostafa Mehdipour Ghazi', 'Akshay Pai', 'Espen Jimenez Solem', 'Sebastian Nørgaard Llambias', 'Mikael Boesen', 'Michael Eriksen Benros', 'Juan Eugenio Iglesias', 'Mads Nielsen'] },
      title: 'Towards Brain MRI Foundation Models for the Clinic: Findings from the FOMO25 Challenge',
      authors: ['Asbjørn Munk', '…', 'Suhyun Ahn', '…', 'Jinah Park', '…', 'Mads Nielsen'],
      venue: 'Medical Image Analysis (FOMO25 Challenge, MICCAI 2025)', short: 'MedIA 2026', figs: [
        { src: 'assets/thumbs/fomo25-pca.png', cap: 'Learned features', alt: 'PCA of decoder features across brain slices' }
      ],
      tags: [],
      links: { arxiv: 'https://arxiv.org/abs/2604.11679' }
    },
    {
      id: 'brainode', name: 'BrainODE', selected: true,
      tldr: 'Predicts how brain structures change shape with age and cognitive status, starting from a single scan.',
      bib: { booktitle: 'Advances in Neural Information Processing Systems (NeurIPS)', year: 2025 },
      title: 'BrainODE: Neural Shape Dynamics for Age- and Disease-aware Brain Trajectories',
      authors: ['Wonjung Park*', 'Suhyun Ahn*', 'Maria del C. Valdés Hernández', 'Susana Muñoz Maniega', 'Jinah Park'],
      equal: true,
      venue: 'NeurIPS 2025', short: 'NeurIPS 2025', figs: [
        { src: 'assets/figs/brainode-1.jpg', cap: 'Shapes predicted over age', alt: 'Hippocampus and ventricle shapes predicted at increasing ages' },
        { src: 'assets/figs/brainode-2.jpg', cap: 'Comparison with baselines', alt: 'Distance of predicted shapes from the ground truth for six methods' },
        { src: 'assets/figs/brainode-3.jpg', cap: 'Shape reconstruction pipeline', alt: 'A template mesh is deformed step by step to match the MRI of each visit' }
      ],
      tags: [],
      links: { paper: 'https://papers.nips.cc/paper_files/paper/2025/hash/abdc8c031aa6c6917c3b593166e5e340-Abstract-Conference.html', poster: 'assets/posters/brainode.pdf' }
    },
    {
      id: 'trust', name: 'Biological Trustworthiness',
      tldr: 'Shows that realistic-looking brain MRI generators can still miss structural differences linked to sex and Alzheimer\'s disease.',
      bib: { booktitle: 'Proceedings of the IEEE/CVF International Conference on Computer Vision (ICCV) Workshops', pages: '644--654', month: 'October', year: 2025 },
      title: 'Are Medical Image Generative Models Biologically Trustworthy?',
      authors: ['Suhyun Ahn', 'Wonjung Park', 'Jinah Park'],
      venue: '1st BISCUIT Workshop at ICCV 2025', short: 'ICCVW 2025', figs: [
        { src: 'assets/figs/trust-1.jpg', cap: 'A decade of generators', alt: 'Brain MRI generators from 2015 to 2025 with their anatomical parcellation' },
        { src: 'assets/figs/trust-2.jpg', cap: 'FID misses a hole in the brain', alt: 'A plausible scan (2D FID 84.5) and one with a spherical hole (2D FID 81.4, lower is better). Values and images from the VCM paper.' },
        { src: 'assets/figs/trust-3.jpg', cap: 'Disease effects fade', alt: 'Mean hippocampus and thalamus shapes in normal controls and Alzheimer\'s disease, real data against two generators' }
      ],
      tags: [{ text: 'Best Paper Award', kind: 'award' }],
      links: { paper: 'https://openaccess.thecvf.com/content/ICCV2025W/BISCUIT/html/Ahn_Are_Medical_Image_Generative_Models_Biologically_Trustworthy_ICCVW_2025_paper.html', poster: 'assets/posters/trust.pdf' }
    },
    {
      id: 'sam3x', name: 'SAM3X',
      tldr: 'Brings SAM to 3D by encoding three anatomical planes and fusing them with a lightweight mixer, without prompts.',
      bib: { booktitle: '2025 IEEE 22nd International Symposium on Biomedical Imaging (ISBI)', pages: '1--5', year: 2025, doi: '10.1109/ISBI60581.2025.10981074' },
      title: 'SAM3X: Efficient 3D-Aware Network for Medical Image Segmentation Using SAM',
      authors: ['Donggyu Lee', 'Suhyun Ahn', 'Seunghyuck Park', 'Jinah Park'],
      venue: 'ISBI 2025', short: 'ISBI 2025', figs: [
        { src: 'assets/figs/sam3x-1.jpg', cap: 'Pipeline', alt: 'SAM3X pipeline with three anatomical planes' },
        { src: 'assets/figs/sam3x-2.jpg', cap: 'Tumor segmentation', alt: 'Brain tumor segmentation by SAM3D, SAM3X and the ground truth' }
      ],
      tags: [],
      links: { paper: 'https://doi.org/10.1109/ISBI60581.2025.10981074', poster: 'assets/posters/sam3x.pdf' }
    },
    {
      id: 'vcm', name: 'VCM', selected: true,
      tldr: 'A lightweight module that adds spatial control to pretrained 3D diffusion models, tested with only 10 to 500 training samples.',
      bib: { booktitle: 'Proceedings of the Winter Conference on Applications of Computer Vision (WACV)', pages: '85--95', month: 'February', year: 2025 },
      title: 'Volumetric Conditioning Module to Control Pretrained Diffusion Models for 3D Medical Images',
      authors: ['Suhyun Ahn', 'Wonjung Park', 'Jihoon Cho', 'Jinah Park'],
      venue: 'WACV 2025', short: 'WACV 2025', figs: [
        { src: 'assets/thumbs/vcm.webp', cap: 'Controlled generation', alt: 'Animation of a brain MRI generated under a spatial condition', still: 'assets/thumbs/vcm-still.png' },
        { src: 'assets/figs/vcm-tasks.jpg', cap: 'One module, many conditions', alt: 'Conditions in blue boxes and the MRI generated from them: uncontrolled, semantic map, partial image, multimodal, super-resolution and translation', print: true },
        { src: 'assets/figs/vcm-2.jpg', cap: 'Pipeline', alt: 'VCM pipeline on top of a frozen diffusion model' }
      ],
      tags: [{ text: 'Oral', kind: 'oral' }],
      links: { paper: 'https://openaccess.thecvf.com/content/WACV2025/html/Ahn_Volumetric_Conditioning_Module_to_Control_Pretrained_Diffusion_Models_for_3D_WACV_2025_paper.html', arxiv: 'https://arxiv.org/abs/2410.21826', poster: 'assets/posters/vcm.pdf' }
    },
    {
      id: 'perinet', name: 'Peripheral Area Projection',
      tldr: 'Projects neighboring brain regions onto the ventricle surface to read its deformation in terms of nearby anatomy.',
      bib: { booktitle: 'Medical Image Understanding and Analysis (MIUA)', year: 2024, note: 'Conference abstract. arXiv:2410.07148' },
      title: 'Lateral Ventricle Shape Modeling using Peripheral Area Projection for Longitudinal Analysis',
      authors: ['Wonjung Park', 'Suhyun Ahn', 'Jinah Park'],
      venue: 'MIUA 2024 (Conference Abstract)', short: 'MIUA 2024', figs: [
        { src: 'assets/thumbs/perinet.png', cap: 'Pipeline', alt: 'Two-stage pipeline' }
      ],
      tags: [],
      links: { paper: 'https://doi.org/10.3389/978-2-8325-1244-9', arxiv: 'https://arxiv.org/abs/2410.07148' }   // paper = Frontiers MIUA 2024 book of abstracts (p. 63); no per-paper DOI.
    }
  ],

  soonTitle: 'Coming Soon · 2027',   // Year only. Do not add months or venues.
  // Under-review work: task line + optional `img` (real input/output example, 600x400). No titles, method names or venues.
  soon: [
    { task: '3D medical image super-resolution and cross-contrast translation from sparsely sampled acquisitions.', img: 'assets/thumbs/soon-sr.png' },
    { task: 'Full-resolution longitudinal brain MRI prediction across ages and disease stages.', img: 'assets/thumbs/soon-longitudinal.png' },
    { task: 'Motion-conditioned video generation: animating a subject from a reference image along a prescribed 3D motion sequence.', img: 'assets/thumbs/soon-motion.png' },
    { task: 'Mapping regional subcortical shape variation to Alzheimer\'s disease and vascular biomarkers, and to subsequent clinical progression.', img: 'assets/thumbs/soon-subcortical.png' },
    { task: 'Radiology report-conditioned generation of 3D CT volumes.', img: 'assets/thumbs/soon-ct.png' }
  ],

  // arXiv-only work (from DBLP). Delete the ones you do not want on the page.
  preprints: [
    {
      id: 'lvnet', name: 'LV-Net',
      tldr: 'Builds subject-specific ventricle meshes from a joint ventricle–hippocampus template and locates subregions linked to Alzheimer\'s disease.',
      bib: { type: 'misc', year: 2025, eprint: '2508.06055', archivePrefix: 'arXiv' },
      title: 'LV-Net: Anatomy-aware lateral ventricle shape modeling with a case study on Alzheimer\'s disease',
      authors: ['Wonjung Park', 'Suhyun Ahn', 'Jinah Park'],
      venue: 'arXiv 2025', short: 'arXiv 2025', figs: [
        { src: 'assets/thumbs/lvnet.png', cap: 'Ventricle–hippocampus template', alt: 'Template mesh colored by neighboring anatomy' }
      ], tags: [],
      links: { arxiv: 'https://arxiv.org/abs/2508.06055' }
    },
    {
      id: 'labeleff', name: 'Label-Efficient Segmentation',
      tldr: 'Fuses 2D diffusion features from orthogonal views to segment 3D brain structures from a single labeled subject.',
      bib: { type: 'misc', year: 2024, eprint: '2407.12329', archivePrefix: 'arXiv' },
      title: 'Label-Efficient 3D Brain Segmentation via Complementary 2D Diffusion Models with Orthogonal Views',
      authors: ['Jihoon Cho', 'Suhyun Ahn', 'Beomju Kim', 'Hyungjoon Bae', 'Xiaofeng Liu', 'Fangxu Xing', 'Kyungeun Lee', 'Georges Elfakhri', 'Van Wedeen', 'Jonghye Woo', 'Jinah Park'],
      venue: 'arXiv 2024', short: 'arXiv 2024', figs: [
        { src: 'assets/thumbs/labeleff.png', cap: 'Pipeline', alt: 'Features from three orthogonal 2D diffusion models fused in 3D' }
      ], tags: [],
      links: { arxiv: 'https://arxiv.org/abs/2407.12329' }
    }
  ]
};
