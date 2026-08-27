// Site Content Configuration
const siteContent = {
    labName: "Laboratory of Cell Ethology",
    tagline: "Digitizing living organisms one cell at a time",
    mission: "Our mission is to understand life by simulating it, from individual cells to complex organisms, and by simulating it we hope to improve it.",
    
    // Research Areas
    researchAreas: [
        {
            title: "Animating tissue",
            image: "/asset/tissue_resized.webp",
            description: "Cell dynamics is a product of its environment. Learning how cells behave in their native tissue context is crucial for identifying effective therapeutic targets"
        },
        {
            title: "Designing cells",
            image: "/asset/cajal_neuron_resized.webp",
            description: "Cells reprogrammed to treat diseases display highly variable behavior inside patients. We need to engineer more consistent behavior in inconsistent environments."
        },
        {
            title: "Interpreting models",
            image: "/asset/cube.webp",
            description: "We mostly treat AI models as a black box: something goes in and a response comes out. This is not acceptable for models that will be used to treat human diseases. "
        },
    ],
    
    // Publications
    selectedPublications: [
        {
            title: "Building Foundation Models to Characterize Cellular Interactions via Geometric Self-Supervised Learning on Spatial Genomics",
            description: "A foundation model for cell interactions",
            image: "/asset/pub/CIFM.webp",
            url: "https://www.biorxiv.org/content/10.1101/2025.01.25.634867v1"
        },
        {
            title: "Identifying perturbations that boost T-cell infiltration into tumors via counterfactual learning of their spatial proteomic profiles",
            description: "Find drug targets from tumor images",
            image: "/asset/pub/counterfactual.webp",
            url: "https://www.nature.com/articles/s41551-025-01357-0"
        },
        {
            title: "Localization of signaling receptors maximizes cellular information acquisition in spatially structured natural environments",
            description: "How cells navigate complex environments",
            image: "/asset/pub/receptor.webp",
            url: "https://www.cell.com/cell-systems/fulltext/S2405-4712(22)00225-3"
        },
        {
            title: "Inferring gene regulation dynamics from static snapshots of gene expression variability",
            description: "Learn dynamical systems from non-dynamical data",
            image: "/asset/pub/pre_2021.webp",
            url: "https://journals.aps.org/pre/abstract/10.1103/PhysRevE.104.044406"
        }
    ],

    // Publications
    allPublications: [
        {
            title: "The Landscape of Single-Cell Foundation Models: Design Principles, Applications, and Open Challenges",
            authors: "Shiyu Jiang, Zhaoyu Fang, Yujie Zhang, Xuting Zhang, Jérémie Kalfon, Weixu Wang, Xi Fu, Aakash Patel, Syed Rizvi, Yuancheng Ryan Lu, Siyu He, Yixin Wang, Kejun Ying, Peter Pao-Huang, Yifan Lu, Weizu Xu, Mengchen Wang, Ziyang Miao, Jianhui Lin, Jimmy Ding, Zitong Jerry Wang, Wei Ouyang, Tianlong Chen, Guoxian Yu, Min Li, Jiayi Ma, Fei Wang, Yuying Xie, Jiliang Tang, Raul Rabadan, David van Dijk, Pengtao Xie, Peng He, Emily B. Fox, Le Song, Fabian J. Theis, Eric Xing, Christina V. Theodoris, Xiaojie Qiu, Jiayuan Ding",
            journal: "Preprints.org (2026)",
            image: "/asset/pub/CIFM.webp",
            url: "https://www.preprints.org/manuscript/202608.1166"
        },
        {
            title: "Evaluating DNA Function Understanding in Genomic Language Models Using Evolutionarily Implausible Sequences",
            authors: "Shiyu Jiang, Xuyin Liu, Zitong Jerry Wang",
            journal: "ACS Synthetic Biology (2026)",
            image: "/asset/pub/nullsettes.webp",
            url: "https://pubs.acs.org/doi/10.1021/acssynbio.6c00024",
            pdf: "/asset/pdfs/evaluating-dna-function-understanding-in-genomic-language-models-using-evolutionarily-implausible-sequences.pdf"
        },
        {
            title: "Lost in Tokenization: Context as the Key to Unlocking Biomolecular Understanding in Scientific LLMs",
            authors: "Kai Zhuang, Jiawei Zhang, Yumou Liu, Hanqun Cao, Chunbin Gu, Mengdi Liu, Zhangyang Gao, Zitong Jerry Wang, Xuanhe Zhou, Pheng-Ann Heng, Lijun Wu, Conghui He, Cheng Tan",
            journal: "ICLR (2026)",
            image: "/asset/pub/tokenization.webp",
            url: "https://arxiv.org/abs/2510.23127",
            pdf: "/asset/pdfs/tokenization.pdf"
        },
        {
            title: "A spatial representation of information underlies probabilistic computation in cells",
            authors: "Matt Thomson, Zitong Jerry Wang",
            journal: "BioRxiv (2026)",
            image: "/asset/pub/spatial_computation.webp",
            url: "https://www.biorxiv.org/content/10.1101/2025.02.12.637580v2",
            pdf: "/asset/pdfs/spatial_computation.pdf"
        },
        {
            title: "ViTally Consistent: Scaling Biological Representation Learning for Cell Microscopy",
            authors: "Kian Kenyon-Dean, Zitong Jerry Wang, John Urbanik, Konstantin Donhauser, Jason Hartford, Saber Saberian, Nil Sahin, Ihab Bendidi, Safiye Celik, Marta Fay, Juan Sebastián Rodríguez Vera, Imran S Haque, Oren Kraus ",
            journal: "ICML (2025)",
            image: "/asset/pub/vitally.webp",
            url: "https://arxiv.org/abs/2411.02572",
            pdf: "/asset/pdfs/vitally.pdf"
        },
        {
            title: "Building Foundation Models to Characterize Cellular Interactions via Geometric Self-Supervised Learning on Spatial Genomics",
            authors: "Yuning You, Zitong Jerry Wang, Kevin Fleisher, Rex Liu, Matt Thomson",
            journal: "BioRxiv (2025)",
            image: "/asset/pub/CIFM.webp",
            url: "https://www.biorxiv.org/content/10.1101/2025.01.25.634867v1",
            pdf: "/asset/pdfs/CIFM.pdf"
        },
        {
            title: "Identifying perturbations that boost T-cell infiltration into tumors via counterfactual learning of their spatial proteomic profiles",
            authors: "Zitong Jerry Wang, Abdullah Farooq, Yu-Jen Chen, Aman Bhargava, Alexander Xu, Matt Thomson",
            journal: "Nature Biomedical Engineering (2025)",
            image: "/asset/pub/counterfactual.webp",
            url: "https://www.nature.com/articles/s41551-025-01357-0",
            pdf: "/asset/pdfs/counterfactual.pdf"
        },
        {
            title: "Multi-ContrastiveVAE disentangles perturbation effects in single cell images from optical pooled screens",
            authors: "Zitong Jerry Wang, Romain Lopez, Jan-Christian Hütter, Takamasa Kudo, Heming Yao, Philipp Hanslovsky, Burkhard Höckendorf, Rahul Moran, David Richmond, Aviv Regev",
            journal: "ICLR 2024 Workshop on Machine Learning for Genomics Explorations",
            image: "/asset/pub/mcvae.webp",
            url: "https://openreview.net/pdf?id=PcpeaehdlL",
            pdf: "/asset/pdfs/mcvae.pdf"
        },
        {
            title: "A Supervised Contrastive Framework for Learning Disentangled Representations of Cell Perturbation Data",
            authors: "Xinming Tu, Jan-Christian Hütter, Zitong Jerry Wang, Takamasa Kudo, Aviv Regev,Romain Lopez",
            journal: "PMLR (2024)",
            image: "/asset/pub/pmlr.webp",
            url: "https://proceedings.mlr.press/v240/tu24a.html",
            pdf: "/asset/pdfs/pmlr.pdf"
        },
        {
            title: "Localization of signaling receptors maximizes cellular information acquisition in spatially structured natural environments",
            authors: "Zitong Jerry Wang, Matt Thomson",
            journal: "Cell Systems (2022)",
            image: "/asset/pub/receptor.webp",
            url: "https://www.cell.com/cell-systems/fulltext/S2405-4712(22)00225-3",
            pdf: "/asset/pdfs/receptor.pdf"
        },
        {
            title: "Inferring gene regulation dynamics from static snapshots of gene expression variability",
            authors: "Euan Joly-Smith, Zitong Jerry Wang, Andreas Hilfinger",
            journal: "Physical Review E (2021)",
            image: "/asset/pub/pre_2021.webp",
            url: "https://journals.aps.org/pre/abstract/10.1103/PhysRevE.104.044406",
            pdf: "/asset/pdfs/pre_2021.pdf"
        }
    ],

    // Team Members
    teamMembers: [
        {
            name: "Jerry Wang",
            image: "/asset/team/jerry_wang.webp",
            title: "Principal Investigator"
        },
        {
            name: "Kai Zhuang",
            image: "/asset/team/kai_zhuang.webp",
            title: "PhD student, joint with Shanghai AI Lab"
        },
        {
            name: "Anze Tong",
            image: "/asset/team/anze_tong.webp",
            title: "Research Associate"
        },
        {
            name: "Yiran Zhang",
            image: "/asset/team/yiran_zhang.webp",
            title: "Research Associate"
        },
        {
            name: "Xuyin Liu",
            image: "/asset/team/xuyin_liu.webp",
            title: "Research Associate"
        },
        {
            name: "Xinyu Wang",
            image: "/asset/team/xinyu_wang.webp",
            title: "PhD student"
        },
        {
            name: "Lanning Liu",
            image: "/asset/team/lanning_liu.webp",
            title: "Lab Administrator"
        },
    ],

    // Alumni Members
    alumniMembers: [
        { name: "Jiahao Zhang", currentPosition: "PhD student, MBUZAI" },
        { name: "Shiyu Jiang", currentPosition: "PhD student, USC" },
        { name: "Zelun Li", currentPosition: "n/a" }
    ]
};
