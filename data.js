// Edit this file to update the site. Empty strings / empty lists hide the matching item.
// Put images in assets/ (e.g. assets/photo.jpg, assets/thumbs/vcm.png) and reference them below.
window.SITE = {
  name: 'Suhyun Ahn',
  role: 'Ph.D. student',
  affiliation: { text: 'School of Computing, KAIST', url: 'https://cs.kaist.ac.kr' },
  lab: { text: 'CGV Lab', url: 'https://cgv.kaist.ac.kr/' },
  advisor: { text: 'Prof. Jinah Park', url: 'https://scholar.google.com/citations?user=cys-jlsAAAAJ&hl=en', note: 'PI' },
  photo: 'assets/photo.jpg',   // Empty = initials circle.
  bio: [   // HTML allowed (links, <strong>).
    'My research interests lie in <strong>generative modeling, representation learning, and computer vision</strong>. I am particularly interested in understanding what pretrained models have learned, identifying which capabilities should be retained, and developing methods to extend them to new tasks and data domains by incorporating domain-specific priors and task-specific constraints.',
    'My research primarily focuses on 3D medical imaging, where complex geometric structures, heterogeneous observations, and temporal dynamics pose unique challenges to generative models. I explore geometry-aware conditioning, pretrained representation transfer, and continuous-time generative modeling, alongside evaluation methods that reveal limitations beyond conventional measures of image fidelity.',
    'Ultimately, I aim to develop generative models that go beyond synthesizing visually realistic observations, enabling reliable analysis, prediction, and understanding of the underlying systems.',
    'Beyond medical imaging, I investigate how spatial understanding and geometric representations can enable more precise control over image and video generation.',
    'Part of my research is carried out within the <a href="https://sstdv-project.github.io/en/" target="_blank" rel="noopener">SSTDV project</a>, a collaboration on synthetic spatio-temporal data generation and evaluation.'
  ],
  links: { email: 'ahn.ssu@kaist.ac.kr', scholar: 'https://scholar.google.com/citations?user=J-VtmP4AAAAJ', github: 'https://github.com/Ahn-Ssu', linkedin: 'https://www.linkedin.com/in/suhyun-ahn-5583ab279/', dblp: '', cv: '' },
  updated: 'December 2026',

  // A paper with  slug: 'vcm'  gets a [ Project ] link to projectBase + 'vcm/'.
  // Create that page with tools/new_paper.py (see CLAUDE.md).
  projectBase: 'https://ahn-ssu.github.io/',

  // Months are unknown, so dates are years only. Use e.g. 'Sep 2026' once you fill them in.
  news: [
    { date: '2026', html: '🎉 “Towards Brain MRI Foundation Models for the Clinic: Findings from the FOMO25 Challenge” is accepted to Medical Image Analysis.' },
    { date: '2026', html: '🎉 “MeshCtrl: A Mesh-conditioned Control for 3D Medical Image Diffusion Models” is accepted to AAAI 2027.' },
    { date: '2026', html: '🏆 Our team CGVision won <b>1st place in the Open Track</b> of the FOMO26 Challenge at MICCAI 2026 (<a href="https://fomo26.github.io/results/" target="_blank" rel="noopener">results</a>, <a href="https://cs.kaist.ac.kr/board/view?bbs_id=news&bbs_sn=11920&menu=83" target="_blank" rel="noopener">KAIST news</a>).' },
    { date: '2026', html: '🎉 “Rethinking Synthetic Brain MRI Evaluation with Decoupled Image and Anatomical Fidelity” is accepted to the 2nd BISCUIT Workshop at ECCV 2026 as an oral presentation.' },
    { date: '2026', html: '🎉 “Adaptability of Vision Foundation Models for 3D Medical Image Segmentation” is published in the IEEE Open Journal of Signal Processing and presented at ICASSP 2026 (OJSP track).' },
    { date: '2026', html: '🎉 “Shape-Guided Self-Supervised Learning for Intracranial Aneurysm Segmentation” is accepted to ISBI 2026 as an oral presentation.' },
    { date: '2025', html: '🏅 “Are Medical Image Generative Models Biologically Trustworthy?” received the <b>Best Paper Award</b> at the 1st BISCUIT Workshop at ICCV 2025 (<a href="https://cs.kaist.ac.kr/board/view?bbs_id=news&bbs_sn=11622&menu=83" target="_blank" rel="noopener">KAIST news</a>).' },
    { date: '2025', html: '🎉 “BrainODE: Neural Shape Dynamics for Age- and Disease-aware Brain Trajectories” is accepted to NeurIPS 2025.' }
  ],

  awards: [
    { year: 2026, title: '1st place, Open Track', where: 'FOMO26 Challenge at MICCAI 2026', note: 'Team CGVision', url: 'https://fomo26.github.io/results/', cert: 'assets/certs/fomo26-open-1st.pdf' },
    { year: 2025, title: 'Best Paper Award', where: '1st BISCUIT Workshop at ICCV 2025', note: 'Are Medical Image Generative Models Biologically Trustworthy?' }
  ],

  // Reviewing roles only (venue and year). Never list paper IDs, reviews or scores. Leave empty to hide the section.
  service: ['CVPR 2027', 'AAAI 2027', 'NeurIPS 2026', 'MICCAI 2026', 'ECCV 2026', 'MICCAI 2025'],

  // "*" after a name = equal contribution. '…' renders as "et al." (fill in when known).
  // img: thumbnail path. If empty, a venue tile is shown. links keys: paper, arxiv, code, project, video, poster.
  pubs: [
    {
      title: 'MeshCtrl: A Mesh-conditioned Control for 3D Medical Image Diffusion Models',
      authors: ['Suhyun Ahn*', 'Hyunjun Park*', 'Wonjung Park*', 'Woojin Na', 'Jinah Park'],
      equal: true,
      venue: 'AAAI 2027', short: 'AAAI 2027', img: 'assets/thumbs/meshctrl.png',
      tags: [],
      links: { project: 'https://hjpark02.github.io/MeshCtrl/' }   // hosted under Hyunjun Park's account, so set directly (no slug)
    },
    {
      title: 'Rethinking Synthetic Brain MRI Evaluation with Decoupled Image and Anatomical Fidelity',
      authors: ['Suhyun Ahn', 'Wonjung Park', 'Woojin Na', 'Jinah Park'],
      venue: '2nd BISCUIT Workshop at ECCV 2026', short: 'ECCVW 2026', img: 'assets/thumbs/rethinking.png',
      tags: [{ text: 'Oral', kind: 'oral' }, { text: 'Best paper finalist', kind: 'candidate' }, { text: 'Workshop', kind: 'plain' }],
      links: { paper: 'https://openreview.net/forum?id=qIwzNeIpEC', poster: 'assets/posters/rethinking.pdf' }
    },
    {
      title: 'Adaptability of Vision Foundation Models for 3D Medical Image Segmentation',
      authors: ['Suhyun Ahn', 'Donggyu Lee', 'Jinah Park'],
      venue: 'IEEE Open Journal of Signal Processing (presented at ICASSP 2026)', short: 'OJSP 2026', img: 'assets/thumbs/ojsp.png',
      tags: [],
      links: { paper: 'https://doi.org/10.1109/OJSP.2025.3650437', poster: 'assets/posters/ojsp.pdf' }
    },
    {
      title: 'Shape-Guided Self-Supervised Learning for Intracranial Aneurysm Segmentation',
      authors: ['Woohyun Jeong', 'Suhyun Ahn', 'Jinah Park'],
      venue: 'ISBI 2026', short: 'ISBI 2026', img: 'assets/thumbs/shape-guided.png',
      tags: [{ text: 'Oral', kind: 'oral' }],
      links: { paper: 'https://doi.org/10.1109/ISBI61048.2026.11515789' }
    },
    {
      title: 'Towards Brain MRI Foundation Models for the Clinic: Findings from the FOMO25 Challenge',
      authors: ['Asbjørn Munk', '…', 'Suhyun Ahn', '…', 'Jinah Park', '…', 'Mads Nielsen'],
      venue: 'Medical Image Analysis (FOMO25 Challenge, MICCAI 2025)', short: 'MedIA 2026', img: 'assets/thumbs/fomo25-pca.png',
      tags: [],
      links: { arxiv: 'https://arxiv.org/abs/2604.11679' }
    },
    {
      title: 'BrainODE: Neural Shape Dynamics for Age- and Disease-aware Brain Trajectories',
      authors: ['Wonjung Park*', 'Suhyun Ahn*', 'Maria del C. Valdés Hernández', 'Susana Muñoz Maniega', 'Jinah Park'],
      equal: true,
      venue: 'NeurIPS 2025', short: 'NeurIPS 2025', img: 'assets/thumbs/brainode.png',
      tags: [],
      links: { paper: 'https://papers.nips.cc/paper_files/paper/2025/hash/abdc8c031aa6c6917c3b593166e5e340-Abstract-Conference.html', poster: 'assets/posters/brainode.pdf' }
    },
    {
      title: 'Are Medical Image Generative Models Biologically Trustworthy?',
      authors: ['Suhyun Ahn', 'Wonjung Park', 'Jinah Park'],
      venue: '1st BISCUIT Workshop at ICCV 2025', short: 'ICCVW 2025', img: 'assets/thumbs/trust.png',
      tags: [{ text: 'Best Paper Award', kind: 'award' }, { text: 'Workshop', kind: 'plain' }],
      links: { paper: 'https://openaccess.thecvf.com/content/ICCV2025W/BISCUIT/html/Ahn_Are_Medical_Image_Generative_Models_Biologically_Trustworthy_ICCVW_2025_paper.html', poster: 'assets/posters/trust.pdf' }
    },
    {
      title: 'SAM3X: Efficient 3D-Aware Network for Medical Image Segmentation Using SAM',
      authors: ['Donggyu Lee', 'Suhyun Ahn', 'Seunghyuck Park', 'Jinah Park'],
      venue: 'ISBI 2025', short: 'ISBI 2025', img: 'assets/thumbs/sam3x.png',
      tags: [],
      links: { paper: 'https://doi.org/10.1109/ISBI60581.2025.10981074', poster: 'assets/posters/sam3x.pdf' }
    },
    {
      title: 'Volumetric Conditioning Module to Control Pretrained Diffusion Models for 3D Medical Images',
      authors: ['Suhyun Ahn', 'Wonjung Park', 'Jihoon Cho', 'Jinah Park'],
      venue: 'WACV 2025', short: 'WACV 2025', img: 'assets/thumbs/vcm.webp', imgStill: 'assets/thumbs/vcm-still.png',
      tags: [{ text: 'Oral', kind: 'oral' }],
      links: { paper: 'https://openaccess.thecvf.com/content/WACV2025/html/Ahn_Volumetric_Conditioning_Module_to_Control_Pretrained_Diffusion_Models_for_3D_WACV_2025_paper.html', arxiv: 'https://arxiv.org/abs/2410.21826', poster: 'assets/posters/vcm.pdf' }
    },
    {
      title: 'Lateral Ventricle Shape Modeling using Peripheral Area Projection for Longitudinal Analysis',
      authors: ['Wonjung Park', 'Suhyun Ahn', 'Jinah Park'],
      venue: 'MIUA 2024 (conference abstract)', short: 'MIUA 2024', img: 'assets/thumbs/perinet.png',
      tags: [],
      links: { paper: 'https://doi.org/10.3389/978-2-8325-1244-9', arxiv: 'https://arxiv.org/abs/2410.07148' }   // paper = Frontiers MIUA 2024 book of abstracts (p. 63); no per-paper DOI.
    }
  ],

  soonTitle: 'Coming soon · 2026',   // Year only. Do not add months or venues.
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
      title: 'LV-Net: Anatomy-aware lateral ventricle shape modeling with a case study on Alzheimer\'s disease',
      authors: ['Wonjung Park', 'Suhyun Ahn', 'Jinah Park'],
      venue: 'arXiv 2025', short: 'arXiv 2025', img: 'assets/thumbs/lvnet.png', tags: [],
      links: { arxiv: 'https://arxiv.org/abs/2508.06055' }
    },
    {
      title: 'Label-Efficient 3D Brain Segmentation via Complementary 2D Diffusion Models with Orthogonal Views',
      authors: ['Jihoon Cho', 'Suhyun Ahn', 'Beomju Kim', '…', 'Jonghye Woo', 'Jinah Park'],
      venue: 'arXiv 2024', short: 'arXiv 2024', img: 'assets/thumbs/labeleff.png', tags: [],
      links: { arxiv: 'https://arxiv.org/abs/2407.12329' }
    }
  ]
};
