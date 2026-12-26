const FALLBACK_CONFIG = {
  app: {
    title: 'Perfil de Carga',
    subtitle: 'Workspace técnico para perfis de carga.',
    default_profile_type: 'DOCUMENTO DE USO TÉCNICO',
    default_language: 'pt-BR',
  },
  paths: {
    output_dir: 'output',
    log_dir: 'logs',
    state_dir: 'state',
    logo_path: 'VISUAL/Enaex Brasil.png',
  },
  layout: {
    scale: 2,
    panel_scale: 3,
    output_size: [1920, 1080],
    header_height: 168,
    top_margin: 176,
    bottom_margin: 92,
    page_margin: 48,
    panel_gap: 24,
    mesh_panel_width: 500,
    profile_panel_gap: 16,
  },
  export: {
    jpg_quality: 95,
    jpg_subsampling: 0,
    write_png: true,
    write_jpg: true,
    write_pdf: true,
  },
  site: {
    storage_key: 'openblast.profile-creator.web.state.v6',
    language_storage_key: 'openblast.profile-creator.web.language.v2',
    supported_languages: ['pt-BR', 'es', 'en', 'zh-CN'],
    preview_size: [1920, 1080],
    export_size: [3840, 2160],
  },
  validation: {
    min_profiles: 1,
    max_profiles: 4,
    required_text_fields: ['polygon_name', 'template_name', 'profile_type'],
  },
  stemming: {
    gravel_density_kg_m3: 1400,
  },
  defaults: {
    template_name: 'Corporate clean',
    polygon_name: 'PP170526 (220-210)',
    observation: 'Perfil de Carregamento',
    profile_type: 'DOCUMENTO DE USO TÉCNICO',
    profile_count: 1,
    labels: {
      stemming: 'Tampão',
      blastbag: 'Bolsa de Ar',
      cartridge: 'Cartucho',
      airdeck: 'Deck de ar',
      column: 'Coluna de carga',
      subdrill: 'Subperfuração',
    },
    profiles: [
      {
        name: 'Perfil A',
        kind: 'produção',
        diametro_furo: 140.0,
        altura_banco: 10.0,
        subperfuracao: 0.6,
        stemming: 2.3,
        air_deck: 0.0,
        air_decks: [],
        blastbag: 0.0,
        blastbags: [],
        segments: [
          { type: 'stemming', height: 2.3 },
          { type: 'column', height: 7.7, has_booster: true },
        ],
        inclinacao: 0.0,
        azimute: 0.0,
        densidade: 1.15,
        has_booster: true,
        booster_weight: 450,
        cordel: 'none',
        cordel_gap: 0.0,
        cordel_gramatura: 40,
      },
    ],
  },
  templates: {
    'Corporate clean': {
      bg: '#FFFFFF',
      panel_bg: '#FFFFFF',
      panel_alt: '#F9FAFB',
      panel_border: '#E5E7EB',
      title: '#111827',
      text: '#1F2937',
      muted: '#374151',
      accent_red: '#D71920',
      accent_blue: '#1D6FB8',
      accent_orange: '#F28C28',
      accent_dark: '#223A8D',
      shadow: [17, 24, 39, 45],
    },
    'Boardroom minimal': {
      bg: '#FFFFFF',
      panel_bg: '#FFFFFF',
      panel_alt: '#F9FAFB',
      panel_border: '#E2E8F0',
      title: '#0F172A',
      text: '#1E293B',
      muted: '#374151',
      accent_red: '#C81D25',
      accent_blue: '#2563EB',
      accent_orange: '#D97706',
      accent_dark: '#1837B8',
      shadow: [15, 23, 42, 35],
    },
    'Executive brief': {
      bg: '#FFFFFF',
      panel_bg: '#FFFFFF',
      panel_alt: '#F8FAFC',
      panel_border: '#CBD5E1',
      title: '#0F2040',
      text: '#1B2B40',
      muted: '#374151',
      accent_red: '#BD1E24',
      accent_blue: '#2D6CDF',
      accent_orange: '#DB7A11',
      accent_dark: '#1C3DB6',
      shadow: [15, 30, 50, 50],
    },
  },
};

const DEFAULT_LANGUAGE = 'pt-BR';
const DEFAULT_LANGUAGE_STORAGE_KEY = 'openblast.profile-creator.web.language.v2';
const DEFAULT_SUPPORTED_LANGUAGES = ['pt-BR', 'es', 'en', 'zh-CN'];

const COPY = {
  'pt-BR': {
    meta: {
      title: 'Perfil de Carga',
      description: 'Workspace profissional para criação, validação e exportação local de perfis de carga.',
    },
    brand: {
      title: 'Perfil de Carga',
      subtitle: 'Charge Profile Workspace',
    },
    topbar: {
      meta: '',
      formats: 'Formatos de exportação',
    },
    hero: {
      eyebrow: 'OPENBLAST / TECHNICAL PROFILES',
      title: 'Perfis de carga com linguagem executiva.',
      subtitle: 'Estruture, valide e exporte lâminas técnicas em um workspace claro, local e pronto para uso em campo.',
      badges: [],
    },
    heroPanel: {
      eyebrow: 'Resumo',
      title: 'Resumo técnico',
      loading: 'Carregando',
      stats: {
        rendering: 'Renderização',
        export: 'Exportação',
        storage: 'Armazenamento',
        storageValue: 'Local',
      },
    },
    controls: {
      language: 'Idioma',
      profileCountWord: { one: 'perfil', many: 'perfis' },
      profileCountAria: 'Quantidade de perfis',
      projectSeed: 'Memória do projeto',
      browserMemory: 'Memória do navegador',
      projectMemory: 'Memória do projeto',
      defaultConfig: 'Configuração padrão',
    },
    buttons: {
      reset: 'Restaurar',
      saveProject: 'Salvar projeto',
      importProject: 'Importar projeto',
      zoomReset: 'Resetar visualização',
      fullscreen: 'Tela cheia',
      exitFullscreen: 'Sair da tela cheia',
      removeProfile: 'Remover perfil',
      addProfile: 'Adicionar perfil',
      uploadLogo: 'Anexar logo',
      uploadMesh: 'Anexar imagem da malha',
      removeMesh: 'Remover imagem',
    },
    preview: {
      eyebrow: 'Pré-visualização',
      title: 'Lâmina ao vivo',
    },
    builderPanel: {
      eyebrow: 'Painel de Controle',
      title: 'Editor',
    },
    sections: {
      config: {
        title: 'Configuração',
        subtitle: 'Logo oficial, observações e imagem da malha.',
      },
      labels: {
        title: 'Rótulos',
        subtitle: 'Terminologia usada na lâmina exportada.',
      },
      profiles: {
        title: 'Perfis',
        subtitle: (max) => `Até ${max} perfis por lâmina.`,
      },
    },
    stateLabels: {
      templateName: 'Modelo',
      polygonName: 'Identificação da malha',
      profileType: 'Tipo de perfil',
    },
    fieldLabels: {
      template: 'Modelo',
      polygonName: 'Identificação da malha',
      observation: 'Observações',
      logo: 'Logo oficial',
      mesh: 'Imagem da malha',
      profileName: 'Nome do perfil',
      kind: 'Categoria visual',
      diameter: 'Diâmetro do furo (mm)',
      height: 'Altura do banco (m)',
      subdrill: 'Subperfuração (m)',
      stemming: 'Tampão (m)',
      blastbag: 'Bolsa de Ar (m)',
      blastbagPosition: 'Posição Bolsa de Ar',
      blastbags: 'Bolsas de Ar',
      addBlastbag: 'Adicionar Bolsa de Ar',
      airdeck: 'Deck de ar (m)',
      airdeckPosition: 'Posição deck de ar',
      airdecks: 'Decks de ar',
      addAirdeck: 'Adicionar deck de ar',
      chargeSequence: 'Sequência do furo',
      segmentType: 'Tipo',
      segmentHeight: 'Altura (m)',
      addSegment: 'Adicionar segmento',
      inclination: 'Inclinação (graus)',
      azimuth: 'Azimute (graus)',
      density: 'Densidade (g/cm3)',
      initiator: 'Iniciador',
      initiatorNone: 'Nenhum',
      initiatorBrinel: 'NonEl (Não Eletrônico)',
      initiatorDVT: 'Eletrônico',
      initiatorBoth: 'NonEl + Eletrônico (Dupla)',
      hasBooster: 'Reforçador (Booster)',
      initiatorNonelDeck: 'Não elétrico (NonEl)',
      initiatorElectricDeck: 'Eletrônico',
      boosterWeight: 'Peso (g)',
      cartridgeCount: 'Cartuchos (pré-corte)',
      cordel: 'Cordel NP',
      addCordel: 'Adicionar cordel',
      cordelFrom: 'De (m)',
      cordelTo: 'Até (m)',
      cordelRemove: 'Remover cordel',
      cordelEmpty: 'Nenhum trecho de cordel. Adicione um e informe o metro inicial e o final.',
      cordelGramatura: 'Gramatura (g/m)',
      emulsion: 'Carga emulsão',
      profileColor: 'Cor do perfil',
    },
    deckPositions: {
      above_stemming: 'Acima do tampão',
      below_stemming: 'Abaixo do tampão',
      mid_charge: 'Meio da carga',
      mid_stemming: 'Meio do tampão',
      lower_charge: 'Fundo da carga',
    },
    segmentTypes: {
      stemming: 'Tampão',
      column: 'Carga',
      cartridge: 'Cartucho',
      blastbag: 'Bolsa de Ar',
      airdeck: 'Deck de ar',
    },
    fieldPlaceholders: {
      observation: 'Observação opcional da exportação.',
    },
    labels: {
      stemming: 'Tampão de Brita',
      blastbag: 'Bolsa de Ar',
      cartridge: 'Cartucho',
      airdeck: 'Deck de ar',
      column: 'Coluna de carga',
      subdrill: 'Subperfuração',
    },
    defaults: {
      profileType: 'DOCUMENTO DE USO TÉCNICO',
      observation: 'Perfil de Carregamento',
      profileNames: ['Perfil A', 'Perfil B'],
      profileNamePrefix: 'Perfil',
    },
    fileChips: {
      logoDefault: 'Logo Enaex padrão',
      meshDefault: 'Nenhuma malha anexada',
    },
    memory: {
      browserActive: 'Dados salvos',
      projectLoaded: 'Configuração carregada',
      defaultConfig: 'Configuração padrão',
    },
    validation: {
      fixBefore: 'Corrija antes de exportar:',
      required: (label) => `${label} é obrigatório.`,
      modelInvalid: 'Modelo visual inválido.',
      countInvalid: 'Quantidade de perfis inválida.',
      countRange: (min, max) => `Quantidade de perfis deve ficar entre ${min} e ${max}.`,
      profilesMismatch: 'Perfis não correspondem à quantidade selecionada.',
      profileNameRequired: (index) => `Nome do perfil ${index} é obrigatório.`,
      numericRequired: (field, index) => `${field} do perfil ${index} deve ser numérico.`,
      cordelRange: (index, trecho, max) => `Perfil ${index}: o trecho de cordel ${trecho} deve ficar entre 0 e ${max} m, com o fim maior que o início.`,
      nonNegative: (field, index) => `${field} do perfil ${index} deve ser maior ou igual a zero.`,
      previewError: (message) => `Falha ao gerar pré-visualização: ${message}`,
      pdfUnavailable: 'Biblioteca PDF indisponível no momento.',
      saveFailure: 'Não foi possível salvar a memória local.',
      projectSaved: 'Arquivo do projeto gerado.',
      projectInvalid: 'Arquivo de projeto inválido. Selecione um JSON gerado por "Salvar projeto".',
      benchExceeded: (index, sequence, limit, excess) => `Perfil ${index}: a sequência do furo ultrapassa banco + subperfuração em ${excess} m (sequência ${sequence} m, limite ${limit} m).`,
      benchProgress: {
        over: (m) => `Passou ${m} m do banco`,
        missing: (m) => `Faltam ${m} m para o banco`,
        full: 'Banco completo',
      },
    },
    svg: {
      title: 'Perfil de Carga',
      desc: 'Perfil de carga editável com composição vetorial.',
      headerTitle: 'PERFIL DE CARGA',
      headerBadge: '',
      meshTitle: 'MALHA DE PERFURAÇÃO',
      meshAttached: 'ARQUIVO ANEXADO',
      meshPrompt: 'Anexe a imagem da malha',
      meshNoAttachment: 'Sem anexo, este painel permanece como referência.',
      referenceMode: 'MODO REFERÊNCIA',
      referenceModeDesc: 'Somente imagem anexada, sem geração sintética da malha.',
      dataTitle: 'DADOS TÉCNICOS',
      dataTitleCompact: 'DADOS',
      groups: { hole: 'Furo e carga', initiation: 'Iniciação e reforço', orientation: 'Orientação e densidade' },
      confidential: 'ESTRITAMENTE PRIVADO E CONFIDENCIAL',
      bench: 'BANCO',
      benchUnit: 'M',
      footerLegend: {
        production: 'Produção',
        cushioning: 'Amortecimento',
        contour: 'Contorno',
      },
      shortLabels: {
        inclination: 'Incl.',
        azimuth: 'Azim.',
        density: 'Dens.',
      },
    },
    kinds: {
      'produção': 'Produção',
      'amortecimento': 'Amortecimento',
      'contorno': 'Contorno',
      'personalizado': 'Personalizado',
    },
    languageNames: {
      'pt-BR': 'Português (Brasil)',
      es: 'Español',
      en: 'English',
      'zh-CN': '中文',
    },
    downloads: {
      baseName: 'openblast-profile-studio',
    },
  },
  en: {
    meta: {
      title: 'Perfil de Carga',
      description: 'Professional workspace for creating, validating, and exporting charge profiles locally.',
    },
    brand: {
      title: 'Perfil de Carga',
      subtitle: 'Charge Profile Workspace',
    },
    topbar: {
      meta: '',
      formats: 'Export formats',
    },
    hero: {
      eyebrow: 'OPENBLAST / TECHNICAL PROFILES',
      title: 'Charge profiles with executive clarity.',
      subtitle: 'Create, validate, and export technical sheets in a clean local workspace built for field teams.',
      badges: ['No install', 'Live SVG', '4K export', 'Local workspace'],
    },
    heroPanel: {
      eyebrow: 'Summary',
      title: 'Technical summary',
      loading: 'Loading',
      stats: {
        rendering: 'Rendering',
        export: 'Export',
        storage: 'Storage',
        storageValue: 'Local',
      },
    },
    controls: {
      language: 'Language',
      profileCountWord: { one: 'profile', many: 'profiles' },
      profileCountAria: 'Profile count',
      projectSeed: 'Project memory',
      browserMemory: 'Browser memory',
      projectMemory: 'Project memory',
      defaultConfig: 'Default configuration',
    },
    buttons: {
      reset: 'Reset',
      saveProject: 'Save project',
      importProject: 'Import project',
      zoomReset: 'Reset view',
      fullscreen: 'Full screen',
      exitFullscreen: 'Exit full screen',
      removeProfile: 'Remove profile',
      addProfile: 'Add profile',
      uploadLogo: 'Upload logo',
      uploadMesh: 'Upload mesh image',
      removeMesh: 'Remove image',
    },
    preview: {
      eyebrow: 'Preview',
      title: 'Live preview',
    },
    builderPanel: {
      eyebrow: 'Control Panel',
      title: 'Editor',
    },
    sections: {
      config: {
        title: 'Configuration',
        subtitle: 'Official logo, notes, and mesh image.',
      },
      labels: {
        title: 'Labels',
        subtitle: 'Terminology used in the exported sheet.',
      },
      profiles: {
        title: 'Profiles',
        subtitle: (max) => `Up to ${max} profiles per sheet.`,
      },
    },
    stateLabels: {
      templateName: 'Template',
      polygonName: 'Mesh ID',
      profileType: 'Profile type',
    },
    fieldLabels: {
      template: 'Template',
      polygonName: 'Mesh ID',
      observation: 'Notes',
      logo: 'Official logo',
      mesh: 'Mesh image',
      profileName: 'Profile name',
      kind: 'Visual category',
      diameter: 'Hole diameter (mm)',
      height: 'Bench height (m)',
      subdrill: 'Subdrilling (m)',
      stemming: 'Stemming (m)',
      blastbag: 'Air bag (m)',
      blastbagPosition: 'Air bag position',
      blastbags: 'Air bags',
      addBlastbag: 'Add air bag',
      airdeck: 'Air deck (m)',
      airdeckPosition: 'Air deck position',
      airdecks: 'Air decks',
      addAirdeck: 'Add air deck',
      chargeSequence: 'Hole sequence',
      segmentType: 'Type',
      segmentHeight: 'Height (m)',
      addSegment: 'Add segment',
      inclination: 'Inclination (degrees)',
      azimuth: 'Azimuth (degrees)',
      density: 'Density (g/cm3)',
      initiator: 'Initiator',
      initiatorNone: 'None',
      initiatorBrinel: 'NonEl (Non-Electronic)',
      initiatorDVT: 'Electronic',
      initiatorBoth: 'NonEl + Electronic (Dual)',
      hasBooster: 'Booster',
      initiatorNonelDeck: 'Non-electric (NonEl)',
      initiatorElectricDeck: 'Electronic',
      boosterWeight: 'Weight (g)',
      cartridgeCount: 'Cartridges (pre-cut)',
      cordel: 'NP Cord',
      addCordel: 'Add cordel',
      cordelFrom: 'From (m)',
      cordelTo: 'To (m)',
      cordelRemove: 'Remove cordel',
      cordelEmpty: 'No cordel sections. Add one and enter the start and end meters.',
      cordelGramatura: 'Grammage (g/m)',
      emulsion: 'Emulsion charge',
      profileColor: 'Profile color',
    },
    deckPositions: {
      above_stemming: 'Above stemming',
      below_stemming: 'Below stemming',
      mid_charge: 'Middle of charge',
      mid_stemming: 'Middle of stemming',
      lower_charge: 'Bottom of charge',
    },
    segmentTypes: {
      stemming: 'Stemming',
      column: 'Charge',
      cartridge: 'Cartridge',
      blastbag: 'Air bag',
      airdeck: 'Air deck',
    },
    fieldPlaceholders: {
      observation: 'Optional note for the export.',
    },
    labels: {
      stemming: 'Stemming',
      blastbag: 'Air bag',
      cartridge: 'Cartridge',
      airdeck: 'Air deck',
      column: 'Charge column',
      subdrill: 'Subdrilling',
    },
    defaults: {
      profileType: 'TECHNICAL USE DOCUMENT',
      observation: 'Standard technical sheet for operational reporting.',
      profileNames: ['Profile A', 'Profile B'],
      profileNamePrefix: 'Profile',
    },
    fileChips: {
      logoDefault: 'Default Enaex logo',
      meshDefault: 'No mesh attached',
    },
    memory: {
      browserActive: 'Saved data',
      projectLoaded: 'Configuration loaded',
      defaultConfig: 'Default configuration',
    },
    validation: {
      fixBefore: 'Fix before export:',
      required: (label) => `${label} is required.`,
      modelInvalid: 'Invalid visual template.',
      countInvalid: 'Invalid profile count.',
      countRange: (min, max) => `Profile count must be between ${min} and ${max}.`,
      profilesMismatch: 'Profiles do not match the selected count.',
      profileNameRequired: (index) => `Profile ${index} name is required.`,
      numericRequired: (field, index) => `${field} for profile ${index} must be numeric.`,
      cordelRange: (index, trecho, max) => `Profile ${index}: cordel section ${trecho} must be between 0 and ${max} m, with the end after the start.`,
      nonNegative: (field, index) => `${field} for profile ${index} must be zero or greater.`,
      previewError: (message) => `Preview generation failed: ${message}`,
      pdfUnavailable: 'PDF library is unavailable right now.',
      saveFailure: 'Could not save local memory.',
      projectSaved: 'Project file generated.',
      projectInvalid: 'Invalid project file. Choose a JSON generated by "Save project".',
      benchExceeded: (index, sequence, limit, excess) => `Profile ${index}: the hole sequence exceeds bench + subdrilling by ${excess} m (sequence ${sequence} m, limit ${limit} m).`,
      benchProgress: {
        over: (m) => `Over the bench by ${m} m`,
        missing: (m) => `${m} m left to fill the bench`,
        full: 'Bench complete',
      },
    },
    svg: {
      title: 'Perfil de Carga',
      desc: 'Editable charge profile with vector composition.',
      headerTitle: 'CHARGE PROFILE',
      headerBadge: '',
      meshTitle: 'DRILLING MESH',
      meshAttached: 'ATTACHED FILE',
      meshPrompt: 'Attach the mesh image',
      meshNoAttachment: 'Without an attachment, this panel remains a reference.',
      referenceMode: 'REFERENCE MODE',
      referenceModeDesc: 'Attached image only, no synthetic mesh generation.',
      dataTitle: 'TECHNICAL DATA',
      dataTitleCompact: 'DATA',
      groups: { hole: 'Hole and charge', initiation: 'Initiation and booster', orientation: 'Orientation and density' },
      confidential: 'STRICTLY PRIVATE AND CONFIDENTIAL',
      bench: 'BENCH',
      benchUnit: 'M',
      footerLegend: {
        production: 'Production',
        cushioning: 'Cushioning',
        contour: 'Contour',
      },
      shortLabels: {
        inclination: 'Inc.',
        azimuth: 'Az.',
        density: 'Den.',
      },
    },
    kinds: {
      'produção': 'Production',
      'amortecimento': 'Cushioning',
      'contorno': 'Contour',
      'personalizado': 'Custom',
    },
    languageNames: {
      'pt-BR': 'Portuguese (Brazil)',
      es: 'Spanish',
      en: 'English',
      'zh-CN': 'Chinese',
    },
    downloads: {
      baseName: 'openblast-profile-studio',
    },
  },
  es: {
    meta: {
      title: 'Perfil de Carga',
      description: 'Workspace profesional para crear, validar y exportar perfiles de carga localmente.',
    },
    brand: {
      title: 'Perfil de Carga',
      subtitle: 'Charge Profile Workspace',
    },
    topbar: {
      meta: '',
      formats: 'Formatos de exportación',
    },
    hero: {
      eyebrow: 'OPENBLAST / TECHNICAL PROFILES',
      title: 'Perfiles de carga con lenguaje ejecutivo.',
      subtitle: 'Cree, valide y exporte láminas técnicas en un workspace claro, local y listo para equipos de campo.',
      badges: [],
    },
    heroPanel: {
      eyebrow: 'Resumen',
      title: 'Resumen técnico',
      loading: 'Cargando',
      stats: {
        rendering: 'Renderizado',
        export: 'Exportación',
        storage: 'Almacenamiento',
        storageValue: 'Local',
      },
    },
    controls: {
      language: 'Idioma',
      profileCountWord: { one: 'perfil', many: 'perfiles' },
      profileCountAria: 'Cantidad de perfiles',
      projectSeed: 'Memoria del proyecto',
      browserMemory: 'Memoria del navegador',
      projectMemory: 'Memoria del proyecto',
      defaultConfig: 'Configuración predeterminada',
    },
    buttons: {
      reset: 'Restaurar',
      saveProject: 'Guardar proyecto',
      importProject: 'Importar proyecto',
      zoomReset: 'Restablecer vista',
      fullscreen: 'Pantalla completa',
      exitFullscreen: 'Salir de pantalla completa',
      removeProfile: 'Eliminar perfil',
      addProfile: 'Agregar perfil',
      uploadLogo: 'Adjuntar logo',
      uploadMesh: 'Adjuntar imagen de la malla',
      removeMesh: 'Quitar imagen',
    },
    preview: {
      eyebrow: 'Vista previa',
      title: 'Lámina en vivo',
    },
    builderPanel: {
      eyebrow: 'Panel de Control',
      title: 'Editor',
    },
    sections: {
      config: {
        title: 'Configuración',
        subtitle: 'Logo oficial, notas e imagen de la malla.',
      },
      labels: {
        title: 'Rótulos',
        subtitle: 'Terminología usada en la lámina exportada.',
      },
      profiles: {
        title: 'Perfiles',
        subtitle: (max) => `Hasta ${max} perfiles por lámina.`,
      },
    },
    stateLabels: {
      templateName: 'Modelo',
      polygonName: 'Identificación de la malla',
      profileType: 'Tipo de perfil',
    },
    fieldLabels: {
      template: 'Modelo',
      polygonName: 'Identificación de la malla',
      observation: 'Observaciones',
      logo: 'Logo oficial',
      mesh: 'Imagen de la malla',
      profileName: 'Nombre del perfil',
      kind: 'Categoría visual',
      diameter: 'Diámetro del barreno (mm)',
      height: 'Altura del banco (m)',
      subdrill: 'Subperforación (m)',
      stemming: 'Taco (m)',
      blastbag: 'Bolsa de aire (m)',
      blastbagPosition: 'Posición bolsa de aire',
      blastbags: 'Bolsas de aire',
      addBlastbag: 'Agregar bolsa de aire',
      airdeck: 'Deck de aire (m)',
      airdeckPosition: 'Posición deck de aire',
      airdecks: 'Decks de aire',
      addAirdeck: 'Agregar deck de aire',
      chargeSequence: 'Secuencia del barreno',
      segmentType: 'Tipo',
      segmentHeight: 'Altura (m)',
      addSegment: 'Agregar segmento',
      inclination: 'Inclinación (grados)',
      azimuth: 'Azimut (grados)',
      density: 'Densidad (g/cm3)',
      initiator: 'Iniciador',
      initiatorNone: 'Ninguno',
      initiatorBrinel: 'NonEl (No Electrónico)',
      initiatorDVT: 'Electrónico',
      initiatorBoth: 'NonEl + Electrónico (Doble)',
      hasBooster: 'Reforzador (Booster)',
      initiatorNonelDeck: 'No eléctrico (NonEl)',
      initiatorElectricDeck: 'Electrónico',
      boosterWeight: 'Peso (g)',
      cartridgeCount: 'Cartuchos (pre-corte)',
      cordel: 'Cordel NP',
      addCordel: 'Agregar cordel',
      cordelFrom: 'Desde (m)',
      cordelTo: 'Hasta (m)',
      cordelRemove: 'Quitar cordel',
      cordelEmpty: 'Ningún tramo de cordel. Agregue uno e indique el metro inicial y final.',
      cordelGramatura: 'Gramaje (g/m)',
      emulsion: 'Carga de emulsión',
      profileColor: 'Color del perfil',
    },
    deckPositions: {
      above_stemming: 'Encima del taco',
      below_stemming: 'Debajo del taco',
      mid_charge: 'Medio de la carga',
      mid_stemming: 'Medio del taco',
      lower_charge: 'Fondo de la carga',
    },
    segmentTypes: {
      stemming: 'Taco',
      column: 'Carga',
      cartridge: 'Cartucho',
      blastbag: 'Bolsa de aire',
      airdeck: 'Deck de aire',
    },
    fieldPlaceholders: {
      observation: 'Observación opcional de la exportación.',
    },
    labels: {
      stemming: 'Taco',
      blastbag: 'Bolsa de aire',
      cartridge: 'Cartucho',
      airdeck: 'Deck de aire',
      column: 'Columna de carga',
      subdrill: 'Subperforación',
    },
    defaults: {
      profileType: 'DOCUMENTO DE USO TÉCNICO',
      observation: 'Lámina técnica estandarizada para reporte operacional.',
      profileNames: ['Perfil A', 'Perfil B'],
      profileNamePrefix: 'Perfil',
    },
    fileChips: {
      logoDefault: 'Logo Enaex predeterminado',
      meshDefault: 'Ninguna malla adjunta',
    },
    memory: {
      browserActive: 'Datos guardados',
      projectLoaded: 'Configuración cargada',
      defaultConfig: 'Configuración predeterminada',
    },
    validation: {
      fixBefore: 'Corrija antes de exportar:',
      required: (label) => `${label} es obligatorio.`,
      modelInvalid: 'Modelo visual inválido.',
      countInvalid: 'Cantidad de perfiles inválida.',
      countRange: (min, max) => `La cantidad de perfiles debe estar entre ${min} y ${max}.`,
      profilesMismatch: 'Los perfiles no corresponden a la cantidad seleccionada.',
      profileNameRequired: (index) => `El nombre del perfil ${index} es obligatorio.`,
      numericRequired: (field, index) => `${field} del perfil ${index} debe ser numérico.`,
      cordelRange: (index, trecho, max) => `Perfil ${index}: el tramo de cordel ${trecho} debe estar entre 0 y ${max} m, con el fin mayor que el inicio.`,
      nonNegative: (field, index) => `${field} del perfil ${index} debe ser mayor o igual a cero.`,
      previewError: (message) => `Error al generar la vista previa: ${message}`,
      pdfUnavailable: 'La biblioteca PDF no está disponible en este momento.',
      saveFailure: 'No fue posible guardar la memoria local.',
      projectSaved: 'Archivo del proyecto generado.',
      projectInvalid: 'Archivo de proyecto no válido. Seleccione un JSON generado por "Guardar proyecto".',
      benchExceeded: (index, sequence, limit, excess) => `Perfil ${index}: la secuencia del barreno supera banco + sobreperforación en ${excess} m (secuencia ${sequence} m, límite ${limit} m).`,
      benchProgress: {
        over: (m) => `Pasa ${m} m del banco`,
        missing: (m) => `Faltan ${m} m para el banco`,
        full: 'Banco completo',
      },
    },
    svg: {
      title: 'Perfil de Carga',
      desc: 'Perfil de carga editable con composición vectorial.',
      headerTitle: 'PERFIL DE CARGA',
      headerBadge: '',
      meshTitle: 'MALLA DE PERFORACIÓN',
      meshAttached: 'ARCHIVO ADJUNTO',
      meshPrompt: 'Adjunte la imagen de la malla',
      meshNoAttachment: 'Sin adjunto, este panel permanece como referencia.',
      referenceMode: 'MODO REFERENCIA',
      referenceModeDesc: 'Solo imagen adjunta, sin generación sintética de malla.',
      dataTitle: 'DATOS TÉCNICOS',
      dataTitleCompact: 'DATOS',
      groups: { hole: 'Barreno y carga', initiation: 'Iniciación y refuerzo', orientation: 'Orientación y densidad' },
      confidential: 'ESTRICTAMENTE PRIVADO Y CONFIDENCIAL',
      bench: 'BANCO',
      benchUnit: 'M',
      footerLegend: {
        production: 'Producción',
        cushioning: 'Amortiguación',
        contour: 'Contorno',
      },
      shortLabels: {
        inclination: 'Incl.',
        azimuth: 'Azim.',
        density: 'Dens.',
      },
    },
    kinds: {
      'produção': 'Producción',
      'amortecimento': 'Amortiguación',
      'contorno': 'Contorno',
      'personalizado': 'Personalizado',
    },
    languageNames: {
      'pt-BR': 'Portugués (Brasil)',
      es: 'Español',
      en: 'Inglés',
      'zh-CN': 'Chino',
    },
    downloads: {
      baseName: 'openblast-profile-studio',
    },
  },
  'zh-CN': {
    meta: {
      title: 'Perfil de Carga',
      description: '用于本地创建、验证并导出装药剖面的专业工作区。',
    },
    brand: {
      title: 'Perfil de Carga',
      subtitle: 'Charge Profile Workspace',
    },
    topbar: {
      meta: '',
      formats: '导出格式',
    },
    hero: {
      eyebrow: 'OPENBLAST / TECHNICAL PROFILES',
      title: '具备咨询级表达的装药剖面。',
      subtitle: '在清晰的本地工作区中创建、验证并导出技术装药剖面图。',
      badges: ['无需安装', '实时 SVG', '4K 导出', '本地工作区'],
    },
    heroPanel: {
      eyebrow: '摘要',
      title: '技术摘要',
      loading: '加载中',
      stats: {
        rendering: '渲染',
        export: '导出',
        storage: '存储',
        storageValue: '本地',
      },
    },
    controls: {
      language: '语言',
      profileCountWord: '个剖面',
      profileCountAria: '剖面数量',
      projectSeed: '项目记忆',
      browserMemory: '浏览器记忆',
      projectMemory: '项目记忆',
      defaultConfig: '默认配置',
    },
    buttons: {
      reset: '重置',
      saveProject: '保存项目',
      importProject: '导入项目',
      zoomReset: '重置视图',
      fullscreen: '全屏',
      exitFullscreen: '退出全屏',
      removeProfile: '移除剖面',
      addProfile: '添加剖面',
      uploadLogo: '上传标志',
      uploadMesh: '上传网格图片',
      removeMesh: '移除图片',
    },
    preview: {
      eyebrow: '预览',
      title: '实时预览',
    },
    builderPanel: {
      eyebrow: '控制面板',
      title: '编辑器',
    },
    sections: {
      config: {
        title: '配置',
        subtitle: '官方 Logo、备注和网格图像。',
      },
      labels: {
        title: '标签',
        subtitle: '导出图中使用的术语。',
      },
      profiles: {
        title: '剖面',
        subtitle: (max) => `每张图最多 ${max} 个剖面。`,
      },
    },
    stateLabels: {
      templateName: '模板',
      polygonName: '网格编号',
      profileType: '剖面类型',
    },
    fieldLabels: {
      template: '模板',
      polygonName: '网格编号',
      observation: '备注',
      logo: '官方 Logo',
      mesh: '网格图片',
      profileName: '剖面名称',
      kind: '可视类别',
      diameter: '孔径 (mm)',
      height: '台阶高度 (m)',
      subdrill: '超深 (m)',
      stemming: '堵塞 (m)',
      blastbag: '缓冲袋 (m)',
      blastbagPosition: '缓冲袋位置',
      blastbags: '缓冲袋',
      addBlastbag: '添加缓冲袋',
      airdeck: '空气间隔 (m)',
      airdeckPosition: '空气间隔位置',
      airdecks: '空气间隔',
      addAirdeck: '添加空气间隔',
      chargeSequence: '炮孔顺序',
      segmentType: '类型',
      segmentHeight: '高度 (m)',
      addSegment: '添加段',
      inclination: '倾角 (度)',
      azimuth: '方位角 (度)',
      density: '密度 (g/cm3)',
      initiator: '起爆器',
      initiatorNone: '无',
      initiatorBrinel: 'NonEl (非电子)',
      initiatorDVT: '电子',
      initiatorBoth: 'NonEl + 电子 (双重)',
      hasBooster: '增强器 (Booster)',
      initiatorNonelDeck: '非电 (NonEl)',
      initiatorElectricDeck: '电子',
      boosterWeight: '重量 (g)',
      cartridgeCount: '药卷 (预裂)',
      cordel: '导爆索 NP',
      addCordel: '添加导爆索',
      cordelFrom: '起点 (m)',
      cordelTo: '终点 (m)',
      cordelRemove: '移除导爆索',
      cordelEmpty: '暂无导爆索段。请添加并填写起止米数。',
      cordelGramatura: '克重 (g/m)',
      emulsion: '乳化炸药',
      profileColor: '剖面颜色',
    },
    deckPositions: {
      above_stemming: '堵塞上方',
      below_stemming: '堵塞下方',
      mid_charge: '装药中部',
      mid_stemming: '堵塞中部',
      lower_charge: '装药底部',
    },
    segmentTypes: {
      stemming: '堵塞',
      column: '装药',
      cartridge: '药卷',
      blastbag: '缓冲袋',
      airdeck: '空气间隔',
    },
    fieldPlaceholders: {
      observation: '导出时的可选备注。',
    },
    labels: {
      stemming: '堵塞',
      blastbag: '缓冲袋',
      cartridge: '药卷',
      airdeck: '空气间隔',
      column: '装药柱',
      subdrill: '超深',
    },
    defaults: {
      profileType: '技术使用文件',
      observation: '用于运行报告的标准技术页面。',
      profileNames: ['剖面 A', '剖面 B'],
      profileNamePrefix: '剖面',
    },
    fileChips: {
      logoDefault: '默认 Enaex Logo',
      meshDefault: '未附加网格',
    },
    memory: {
      browserActive: '数据已保存',
      projectLoaded: '配置已加载',
      defaultConfig: '默认配置',
    },
    validation: {
      fixBefore: '导出前请修正：',
      required: (label) => `${label} 为必填项。`,
      modelInvalid: '无效的可视模板。',
      countInvalid: '无效的剖面数量。',
      countRange: (min, max) => `剖面数量必须在 ${min} 和 ${max} 之间。`,
      profilesMismatch: '剖面与所选数量不一致。',
      profileNameRequired: (index) => `剖面 ${index} 的名称必填。`,
      numericRequired: (field, index) => `剖面 ${index} 的 ${field} 必须为数字。`,
      cordelRange: (index, trecho, max) => `剖面 ${index}：导爆索第 ${trecho} 段需在 0 到 ${max} m 之间，且终点大于起点。`,
      nonNegative: (field, index) => `剖面 ${index} 的 ${field} 必须大于或等于零。`,
      previewError: (message) => `预览生成失败：${message}`,
      pdfUnavailable: '当前无法使用 PDF 库。',
      saveFailure: '无法保存本地记忆。',
      projectSaved: '项目文件已生成。',
      projectInvalid: '项目文件无效。请选择由“保存项目”生成的 JSON 文件。',
      benchExceeded: (index, sequence, limit, excess) => `剖面 ${index}：炮孔序列超出台阶高度加超钻 ${excess} m（序列 ${sequence} m，限值 ${limit} m）。`,
      benchProgress: {
        over: (m) => `超出台阶 ${m} m`,
        missing: (m) => `还差 ${m} m 填满台阶`,
        full: '台阶已填满',
      },
    },
    svg: {
      title: 'Perfil de Carga',
      desc: '可编辑的装药剖面，采用矢量组成。',
      headerTitle: '装药剖面',
      headerBadge: '',
      meshTitle: '钻孔网格',
      meshAttached: '已附加文件',
      meshPrompt: '请附加网格图片',
      meshNoAttachment: '未附加时，此面板仅作为参考。',
      referenceMode: '参考模式',
      referenceModeDesc: '仅使用附加图片，不生成合成网格。',
      dataTitle: '技术数据',
      dataTitleCompact: '数据',
      groups: { hole: '炮孔与装药', initiation: '起爆与增强件', orientation: '方位与密度' },
      confidential: '严格保密',
      bench: '台阶',
      benchUnit: 'M',
      footerLegend: {
        production: '生产',
        cushioning: '缓冲',
        contour: '轮廓',
      },
      shortLabels: {
        inclination: '倾角',
        azimuth: '方位',
        density: '密度',
      },
    },
    kinds: {
      'produção': '生产',
      'amortecimento': '缓冲',
      'contorno': '轮廓',
      'personalizado': '自定义',
    },
    languageNames: {
      'pt-BR': '葡萄牙语（巴西）',
      es: '西班牙语',
      en: '英语',
      'zh-CN': '中文',
    },
    downloads: {
      baseName: 'openblast-profile-studio',
    },
  },
};

const KIND_OPTIONS = ['produção', 'amortecimento', 'contorno', 'personalizado'];
const KIND_ACCENTS = {
  produção: { accent: '#1565C0', soft: '#E3F2FD', title: 'Produção' },
  amortecimento: { accent: '#EF9A3A', soft: '#FFF3E0', title: 'Amortecimento' },
  contorno: { accent: '#D71920', soft: '#FFE3E5', title: 'Contorno' },
  personalizado: { accent: '#223A8D', soft: '#E8ECFA', title: 'Personalizado' },
};

// Cor padrão de cada perfil pela posição (1º a 4º); o usuário pode trocar no editor.
const PROFILE_COLOR_PRESETS = ['#1565C0', '#D71920', '#2E7D32', '#00838F'];

function normalizeColor(value, fallback) {
  const text = typeof value === 'string' ? value.trim() : '';
  return /^#[0-9a-f]{6}$/i.test(text) ? text.toUpperCase() : fallback;
}

function normalizeLanguage(value) {
  const raw = String(value ?? '').trim();
  if (!raw) return DEFAULT_LANGUAGE;
  const normalized = raw.replace('_', '-').toLowerCase();
  if (normalized.startsWith('pt')) return 'pt-BR';
  if (normalized.startsWith('es')) return 'es';
  if (normalized.startsWith('zh')) return 'zh-CN';
  if (normalized.startsWith('en')) return 'en';
  return DEFAULT_LANGUAGE;
}

function getSupportedLanguages(currentConfig = config) {
  const source = Array.isArray(currentConfig?.site?.supported_languages)
    ? currentConfig.site.supported_languages
    : DEFAULT_SUPPORTED_LANGUAGES;
  return source.map(normalizeLanguage).filter((value, index, array) => array.indexOf(value) === index);
}

function getLanguageStorageKey(currentConfig = config) {
  return currentConfig?.site?.language_storage_key || DEFAULT_LANGUAGE_STORAGE_KEY;
}

function getActiveLanguage() {
  return normalizeLanguage(state?.language || config?.app?.default_language || DEFAULT_LANGUAGE);
}

function getCopy(lang = getActiveLanguage()) {
  return COPY[normalizeLanguage(lang)] || COPY[DEFAULT_LANGUAGE];
}

function defaultProfileName(lang, index) {
  const copy = getCopy(lang);
  return copy.defaults.profileNames[index] || `${copy.defaults.profileNamePrefix} ${index + 1}`;
}

function profileCountText(count, lang = getActiveLanguage()) {
  const copy = getCopy(lang);
  const unit = copy.controls.profileCountWord;
  if (typeof unit === 'string') return `${count} ${unit}`;
  return `${count} ${count === 1 ? unit.one : unit.many}`;
}

function getSeedSourceLabel(source, lang = getActiveLanguage()) {
  const copy = getCopy(lang);
  if (source === 'browser') return copy.controls.browserMemory;
  if (source === 'project') return copy.controls.projectMemory;
  return copy.controls.defaultConfig;
}

function getMemoryStatusText(source, lang = getActiveLanguage()) {
  const copy = getCopy(lang);
  if (source === 'browser') return copy.memory.browserActive;
  if (source === 'project') return copy.memory.projectLoaded;
  return copy.memory.defaultConfig;
}

function fieldLabel(field, lang = getActiveLanguage()) {
  const copy = getCopy(lang);
  return copy.fieldLabels[field] || field;
}

function stateLabel(field, lang = getActiveLanguage()) {
  const copy = getCopy(lang);
  return copy.stateLabels[field] || fieldLabel(field, lang);
}

function kindLabel(kind, lang = getActiveLanguage()) {
  const copy = getCopy(lang);
  return copy.kinds[normalizeKind(kind)] || copy.kinds.personalizado;
}

function languageDisplayName(code, lang = getActiveLanguage()) {
  const copy = getCopy(lang);
  return copy.languageNames[normalizeLanguage(code)] || copy.languageNames[DEFAULT_LANGUAGE];
}

function getDownloadBaseName(lang = getActiveLanguage()) {
  return getCopy(lang).downloads.baseName;
}

function readLanguagePreference(currentConfig = config) {
  try {
    const raw = localStorage.getItem(getLanguageStorageKey(currentConfig));
    return raw ? normalizeLanguage(raw) : null;
  } catch {
    return null;
  }
}

function saveLanguagePreference(currentConfig, language) {
  try {
    localStorage.setItem(getLanguageStorageKey(currentConfig), normalizeLanguage(language));
  } catch {
    /* noop */
  }
}

function translateStateDefaults(previousLanguage, nextLanguage) {
  if (!state) return;
  const prev = normalizeLanguage(previousLanguage);
  const next = normalizeLanguage(nextLanguage);
  if (prev === next) return;

  const prevCopy = getCopy(prev);
  const nextCopy = getCopy(next);

  state.profileType = nextCopy.defaults.profileType;

  if (state.observation === prevCopy.defaults.observation) {
    state.observation = nextCopy.defaults.observation;
  }

  if (state.labels && typeof state.labels === 'object') {
    for (const key of Object.keys(nextCopy.labels)) {
      if (state.labels[key] === prevCopy.labels[key]) {
        state.labels[key] = nextCopy.labels[key];
      }
    }
  }

  if (Array.isArray(state.profiles)) {
    state.profiles.forEach((profile, index) => {
      if (!profile || typeof profile !== 'object') return;
      if (profile.name === defaultProfileName(prev, index)) {
        profile.name = defaultProfileName(next, index);
      }
    });
  }

  state.language = next;
}

const PROFILE_FIELDS = [
  'name',
  'kind',
  'color',
  'diametro_furo',
  'altura_banco',
  'subperfuracao',
  'stemming',
  'blastbag',
  'blastbags',
  'air_deck',
  'air_decks',
  'segments',
  'inclinacao',
  'azimute',
  'densidade',
  'has_booster',
  'booster_weight',
  'cordel_trechos',
  'cordel_gramatura',
];

const DECK_POSITIONS = ['above_stemming', 'mid_stemming', 'below_stemming', 'mid_charge', 'lower_charge'];
const SEGMENT_TYPES = ['stemming', 'column', 'cartridge', 'blastbag', 'airdeck'];
const CARTRIDGE_COUNT_MIN = 1;
const CARTRIDGE_COUNT_MAX = 6;

const DEFAULT_STORAGE_KEY = 'openblast.profile-creator.web.state.v6';
const DEFAULT_EXPORT_SIZE = [3840, 2160];
const DEFAULT_PREVIEW_SIZE = [1920, 1080];

const dom = {};
let config = null;
let state = null;
let lastValidSvg = '';
let lastValidState = null;
let logoDataUrl = '';
let fontDataUrl = '';
let seedSource = 'default';
let updateTimer = 0;
let saveTimer = 0;
let selectedProfileIndex = 0;
let selectedSegmentKey = null;

const measureCanvas = document.createElement('canvas');
const measureCtx = measureCanvas.getContext('2d');

function clone(value) {
  if (typeof structuredClone === 'function') return structuredClone(value);
  return JSON.parse(JSON.stringify(value));
}

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function normalizeNumber(value, fallback = 0) {
  const num = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(num) ? num : fallback;
}

function normalizeDeckCount(value, fallback = 1) {
  return clamp(Math.round(normalizeNumber(value, fallback)), 0, 8);
}

function normalizeDeckPosition(value, fallback = 'below_stemming') {
  return DECK_POSITIONS.includes(value) ? value : fallback;
}

function normalizeDeckItems(items, legacyTotal, legacyCount, legacyPosition, fallbackItems, fallbackPosition) {
  const fromArray = Array.isArray(items) ? items : null;
  const source = fromArray || (() => {
    const total = Math.max(normalizeNumber(legacyTotal, 0), 0);
    const count = normalizeDeckCount(legacyCount ?? (total > 0 ? 1 : 0), total > 0 ? 1 : 0);
    if (total <= 0 || count <= 0) return [];
    return Array.from({ length: count }, () => ({
      height: total / count,
      position: normalizeDeckPosition(legacyPosition, fallbackPosition),
    }));
  })();
  const fallback = Array.isArray(fallbackItems) ? fallbackItems : [];
  const normalized = source.map((item, index) => {
    const fallbackItem = fallback[index] || fallback[0] || {};
    return {
      height: Math.max(normalizeNumber(item?.height, fallbackItem.height ?? 0), 0),
      position: normalizeDeckPosition(item?.position, fallbackItem.position || fallbackPosition),
    };
  }).filter((item) => item.height > 0);
  return normalized.slice(0, 8);
}

function sumDeckItems(items) {
  return Array.isArray(items) ? items.reduce((total, item) => total + Math.max(normalizeNumber(item?.height, 0), 0), 0) : 0;
}

function normalizeSegmentType(value, fallback = 'column') {
  return SEGMENT_TYPES.includes(value) ? value : fallback;
}

function normalizeSegments(items, profile, fallbackSegments = []) {
  const source = Array.isArray(items) && items.length
    ? items
    : (() => {
      const stem = Math.max(normalizeNumber(profile.stemming, 0), 0);
      const blastbags = normalizeDeckItems(profile.blastbags, profile.blastbag, profile.blastbag_count, profile.blastbag_position, [], 'below_stemming');
      const airdecks = normalizeDeckItems(profile.air_decks, profile.air_deck, profile.air_deck_count, profile.air_deck_position, [], 'mid_charge');
      const accessories = sumDeckItems(blastbags) + sumDeckItems(airdecks);
      const column = Math.max(normalizeNumber(profile.altura_banco, 0) - stem - accessories, 0);
      return [
        ...(stem > 0 ? [{ type: 'stemming', height: stem }] : []),
        ...blastbags.map((item) => ({ type: 'blastbag', height: item.height })),
        ...(column > 0 ? [{ type: 'column', height: column }] : []),
        ...airdecks.map((item) => ({ type: 'airdeck', height: item.height })),
      ];
    })();
  const fallback = Array.isArray(fallbackSegments) ? fallbackSegments : [];
  return source.map((item, index) => {
    const fallbackItem = fallback[index] || fallback[0] || {};
    return {
      type: normalizeSegmentType(item?.type, fallbackItem.type || 'column'),
      height: Math.max(normalizeNumber(item?.height, fallbackItem.height ?? 0), 0),
      has_booster: Boolean(item?.has_booster),
      has_nonel: Boolean(item?.has_nonel),
      has_electric: Boolean(item?.has_electric),
      cartridge_count: clampInteger(item?.cartridge_count, CARTRIDGE_COUNT_MIN, CARTRIDGE_COUNT_MAX, CARTRIDGE_COUNT_MIN),
    };
  }).filter((item) => item.height > 0).slice(0, 24);
}

function sumSegmentsByType(segments, type) {
  return Array.isArray(segments)
    ? segments.reduce((total, item) => total + (item.type === type ? Math.max(normalizeNumber(item.height, 0), 0) : 0), 0)
    : 0;
}

function sumSequenceHeights(segments) {
  return Array.isArray(segments)
    ? segments.reduce((total, item) => total + Math.max(normalizeNumber(item?.height, 0), 0), 0)
    : 0;
}

// Limite da sequência do furo: altura do banco somada à subperfuração.
function benchLimitM(profile) {
  return normalizeNumber(profile.altura_banco, 0) + Math.max(normalizeNumber(profile.subperfuracao, 0), 0);
}

// Diferença, em centímetros, entre a sequência do furo e o limite (banco + subperfuração). Positivo = ultrapassa.
function benchExcessCm(profile) {
  if (!Number.isFinite(profile.altura_banco)) return 0;
  return Math.round(sumSequenceHeights(profile.segments) * 100) - Math.round(benchLimitM(profile) * 100);
}

// Comprimento do furo desenhado: sequência + subperfuração, em centímetros para não mostrar ruído de ponto flutuante.
// Os metros do cordel seguem essa escala, a partir da boca.
function holeLengthM(profile) {
  const lengthM = sumSequenceHeights(profile.segments) + Math.max(normalizeNumber(profile.subperfuracao, 0), 0);
  return Math.round(lengthM * 100) / 100;
}

// Trechos de cordel NP: { start, end } em metros medidos a partir da boca do furo.
// Campo apagado é salvo como null (JSON de NaN): volta vazio, para a validação acusar em vez de assumir 0.
// Arredonda a centímetros: valores já salvos com ruído de ponto flutuante voltam limpos.
function normalizeCordelMeters(value) {
  if (value === null) return Number.NaN;
  return Math.round(normalizeNumber(value, 0) * 100) / 100;
}

function normalizeCordelTrechos(items) {
  if (!Array.isArray(items)) return [];
  return items.map((item) => ({
    start: normalizeCordelMeters(item?.start),
    end: normalizeCordelMeters(item?.end),
  }));
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function clampInteger(value, min, max, fallback = min) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  return clamp(Math.round(parsed), min, max);
}

function hexToRgb(hex) {
  const normalized = hex.replace('#', '');
  return {
    r: Number.parseInt(normalized.slice(0, 2), 16),
    g: Number.parseInt(normalized.slice(2, 4), 16),
    b: Number.parseInt(normalized.slice(4, 6), 16),
  };
}

function rgbToHex(r, g, b) {
  const toHex = (n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0').toUpperCase();
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function mixHex(a, b, t) {
  const start = hexToRgb(a);
  const end = hexToRgb(b);
  return rgbToHex(
    start.r + (end.r - start.r) * t,
    start.g + (end.g - start.g) * t,
    start.b + (end.b - start.b) * t,
  );
}

function formatDecimal(value, digits = 2, lang = getActiveLanguage()) {
  const num = Number(value);
  const safeValue = Number.isFinite(num) ? num : 0;
  return new Intl.NumberFormat(normalizeLanguage(lang), {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
    useGrouping: false,
  }).format(safeValue);
}

function shortText(text, max = 18) {
  const value = String(text ?? '').trim();
  if (value.length <= max) return value;
  return `${value.slice(0, Math.max(0, max - 3)).trimEnd()}...`;
}

function pluralProfiles(count) {
  return profileCountText(count);
}

function labelSet() {
  return state?.labels || getCopy().labels;
}

function normalizeKind(value) {
  const raw = String(value ?? '').trim().toLowerCase();
  if (!raw) return 'personalizado';
  if (KIND_OPTIONS.includes(raw)) return raw;
  for (const language of getSupportedLanguages()) {
    const copy = getCopy(language);
    const match = Object.entries(copy.kinds).find(([, label]) => label.toLowerCase() === raw);
    if (match) return match[0];
  }
  return 'personalizado';
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

// Logo e malha só entram no estado como imagens data:, evitando atributos injetados por arquivos de projeto.
// Qualquer subtipo de imagem em base64 (sem aspas nem colchetes, que quebrariam o atributo no SVG).
const DATA_IMAGE_URL_PATTERN = /^data:image\/[a-z0-9.+-]+;base64,[A-Za-z0-9+\/=]+$/i;

function safeDataUrl(value) {
  const text = isNonEmptyString(value) ? String(value).trim() : '';
  return DATA_IMAGE_URL_PATTERN.test(text) ? text : '';
}

function resolveTemplateName(value, currentConfig = config) {
  const raw = isNonEmptyString(value) ? String(value).trim() : '';
  if (!raw) return '';
  if (currentConfig?.templates?.[raw]) return raw;
  return '';
}

function loadJson(path, fallback = null) {
  return fetch(path, { cache: 'no-store' })
    .then((response) => {
      if (!response.ok) throw new Error(`${path} ${response.status}`);
      return response.json();
    })
    .catch(() => clone(fallback));
}

function getStorageKey(currentConfig) {
  return currentConfig?.site?.storage_key || DEFAULT_STORAGE_KEY;
}

function createDefaultState(currentConfig, language = currentConfig?.app?.default_language || DEFAULT_LANGUAGE) {
  const defaults = currentConfig.defaults;
  const lang = normalizeLanguage(language);
  const copy = getCopy(lang);
  const defaultTemplate = resolveTemplateName(defaults.template_name, currentConfig) || Object.keys(currentConfig.templates || {})[0] || '';
  const profiles = clone(defaults.profiles).map((profile, index) => ({
    ...profile,
    kind: normalizeKind(profile.kind),
    color: PROFILE_COLOR_PRESETS[index] || PROFILE_COLOR_PRESETS[0],
    name: copy.defaults.profileNames[index] || `${copy.defaults.profileNamePrefix} ${index + 1}`,
    has_booster: typeof profile.has_booster === 'boolean' ? profile.has_booster : true,
    booster_weight: normalizeNumber(profile.booster_weight, 450),
    cordel_trechos: [],
    cordel_gramatura: normalizeNumber(profile.cordel_gramatura, 40),
  }));
  return {
    language: lang,
    profileType: copy.defaults.profileType,
    templateName: defaultTemplate,
    polygonName: defaults.polygon_name,
    observation: copy.defaults.observation,
    profileCount: clamp(Number(defaults.profile_count) || 2, currentConfig.validation.min_profiles, currentConfig.validation.max_profiles),
    labels: clone(copy.labels),
    profiles,
    logo: {
      name: '',
      type: '',
      dataUrl: '',
    },
    mesh: {
      name: '',
      type: '',
      dataUrl: '',
    },
  };
}

function normalizeProfile(source, fallback, index, defaultCount, language = DEFAULT_LANGUAGE) {
  const profile = clone(fallback);
  if (source && typeof source === 'object') {
    for (const field of PROFILE_FIELDS) {
      if (field in source) profile[field] = source[field];
    }
  }

  profile.name = isNonEmptyString(profile.name) ? String(profile.name).trim() : defaultProfileName(language, index);
  profile.kind = normalizeKind(profile.kind);
  profile.color = normalizeColor(profile.color, PROFILE_COLOR_PRESETS[index] || PROFILE_COLOR_PRESETS[0]);
  profile.diametro_furo = normalizeNumber(profile.diametro_furo, fallback.diametro_furo);
  profile.altura_banco = normalizeNumber(profile.altura_banco, fallback.altura_banco);
  profile.subperfuracao = normalizeNumber(profile.subperfuracao, fallback.subperfuracao);
  profile.stemming = normalizeNumber(profile.stemming, fallback.stemming);
  profile.blastbags = normalizeDeckItems(profile.blastbags, profile.blastbag, source?.blastbag_count, source?.blastbag_position, fallback.blastbags, 'below_stemming');
  profile.air_decks = normalizeDeckItems(profile.air_decks, profile.air_deck, source?.air_deck_count, source?.air_deck_position, fallback.air_decks, 'mid_charge');
  profile.segments = normalizeSegments(profile.segments, profile, fallback.segments);
  profile.stemming = sumSegmentsByType(profile.segments, 'stemming');
  profile.blastbag = sumSegmentsByType(profile.segments, 'blastbag');
  profile.air_deck = sumSegmentsByType(profile.segments, 'airdeck');
  profile.inclinacao = normalizeNumber(profile.inclinacao, fallback.inclinacao);
  profile.azimute = normalizeNumber(profile.azimute, fallback.azimute);
  profile.densidade = normalizeNumber(profile.densidade, fallback.densidade);
  profile.has_booster = Boolean(profile.has_booster);
  profile.booster_weight = normalizeNumber(profile.booster_weight, fallback.booster_weight || 450);
  // Formato antigo (cordel 'np' + trecho sem cordel): vira um trecho do metro do gap até o fim do furo.
  const legacyCordel = source?.cordel === 'np' && !Array.isArray(source?.cordel_trechos);
  profile.cordel_trechos = legacyCordel
    ? [{ start: normalizeNumber(source.cordel_gap, 0), end: holeLengthM(profile) }]
    : normalizeCordelTrechos(profile.cordel_trechos);
  profile.cordel_gramatura = normalizeNumber(profile.cordel_gramatura, fallback.cordel_gramatura || 40);

  if (index >= defaultCount && !isNonEmptyString(source?.name)) {
    profile.name = defaultProfileName(language, index);
  }

  return profile;
}

function mergeLoadedState(currentConfig, savedState) {
  const request = savedState?.request && typeof savedState.request === 'object' ? savedState.request : savedState;
  const requestedLanguage = normalizeLanguage(request?.language || currentConfig.app.default_language || DEFAULT_LANGUAGE);
  const base = createDefaultState(currentConfig, requestedLanguage);
  const validation = currentConfig.validation;
  const defaultCount = base.profiles.length;

  if (!request || typeof request !== 'object') return base;

  // Aceita as chaves do seed (snake_case) e as do estado salvo no navegador ou no projeto (camelCase).
  const templateName = resolveTemplateName(request.template_name ?? request.templateName, currentConfig) || base.templateName;

  const rawPolygonName = request.polygon_name ?? request.polygonName;
  const polygonName = isNonEmptyString(rawPolygonName) ? String(rawPolygonName).trim() : base.polygonName;
  const observation = typeof request.observation === 'string' ? request.observation : base.observation;
  const profileType = base.profileType;

  const labels = clone(base.labels);
  if (request.labels && typeof request.labels === 'object') {
    for (const key of Object.keys(labels)) {
      if (isNonEmptyString(request.labels[key])) labels[key] = String(request.labels[key]).trim();
    }
  }
  // Memórias salvas no navegador antes da renomeação mantêm o rótulo antigo do tampão.
  if (requestedLanguage === 'pt-BR' && labels.stemming === 'Tampão') labels.stemming = base.labels.stemming;

  const savedProfiles = Array.isArray(request.profiles) ? request.profiles : [];
  const rawCount = request.profile_count ?? request.profileCount;
  const requestedCount = Number.isInteger(rawCount) ? rawCount : savedProfiles.length || base.profileCount;
  const profileCount = clamp(requestedCount, validation.min_profiles, validation.max_profiles);
  const profiles = [];

  for (let index = 0; index < profileCount; index += 1) {
    const fallback = base.profiles[index] || base.profiles[base.profiles.length - 1];
    profiles.push(normalizeProfile(savedProfiles[index], fallback, index, defaultCount, requestedLanguage));
  }

  const state = {
    language: requestedLanguage,
    profileType,
    templateName,
    polygonName,
    observation,
    profileCount,
    labels,
    profiles,
    logo: (() => {
      const asset = request.logo && typeof request.logo === 'object' ? request.logo : {};
      return {
        name: isNonEmptyString(asset.name) ? String(asset.name).trim() : '',
        type: isNonEmptyString(asset.type) ? String(asset.type).trim() : '',
        dataUrl: safeDataUrl(asset.dataUrl),
      };
    })(),
    mesh: (() => {
      const asset = request.mesh && typeof request.mesh === 'object' ? request.mesh : base.mesh;
      return {
        name: isNonEmptyString(asset?.name) ? String(asset.name).trim() : '',
        type: isNonEmptyString(asset?.type) ? String(asset.type).trim() : '',
        dataUrl: safeDataUrl(asset?.dataUrl),
      };
    })(),
  };

  // Estado com erro é carregado mesmo assim: a validação mostra o motivo e bloqueia
  // lâmina e exportação, sem descartar o trabalho salvo.
  return state;
}

// options.ignoreBenchExcess: deixa de fora o erro de sequência acima do banco (usado ao salvar o projeto).
function validateState(appState, currentConfig, options = {}) {
  const issues = [];
  const validation = currentConfig.validation;
  const lang = normalizeLanguage(appState?.language || getActiveLanguage());
  const copy = getCopy(lang);

  for (const field of validation.required_text_fields) {
    if (!isNonEmptyString(appState[fieldToStateKey(field)] ?? appState[field])) {
      issues.push(copy.validation.required(stateLabel(field, lang)));
    }
  }

  if (!resolveTemplateName(appState.templateName, currentConfig)) {
    issues.push(copy.validation.modelInvalid);
  }

  if (!Number.isInteger(appState.profileCount)) {
    issues.push(copy.validation.countInvalid);
  } else if (appState.profileCount < validation.min_profiles || appState.profileCount > validation.max_profiles) {
    issues.push(copy.validation.countRange(validation.min_profiles, validation.max_profiles));
  }

  if (!Array.isArray(appState.profiles) || appState.profiles.length !== appState.profileCount) {
    issues.push(copy.validation.profilesMismatch);
  }

  const numericFields = [
    'diametro_furo',
    'altura_banco',
    'subperfuracao',
    'stemming',
    'air_deck',
    'blastbag',
    'inclinacao',
    'azimute',
    'densidade',
    'cordel_gramatura',
  ];

  appState.profiles?.forEach((profile, index) => {
    if (!isNonEmptyString(profile.name)) issues.push(copy.validation.profileNameRequired(index + 1));
    for (const field of numericFields) {
      const value = profile[field];
      if (!Number.isFinite(value)) {
        issues.push(copy.validation.numericRequired(fieldLabel(field, lang), index + 1));
      } else if (value < 0) {
        issues.push(copy.validation.nonNegative(fieldLabel(field, lang), index + 1));
      }
    }
    for (const [collection, heightLabel, positionLabel] of [
      ['air_decks', copy.fieldLabels.airdeck, copy.fieldLabels.airdeckPosition],
      ['blastbags', copy.fieldLabels.blastbag, copy.fieldLabels.blastbagPosition],
    ]) {
      if (!Array.isArray(profile[collection])) continue;
      profile[collection].forEach((item, itemIndex) => {
        if (!Number.isFinite(item?.height) || item.height < 0) issues.push(copy.validation.nonNegative(`${heightLabel} ${itemIndex + 1}`, index + 1));
        if (!DECK_POSITIONS.includes(item?.position)) issues.push(copy.validation.required(`${positionLabel} ${itemIndex + 1}`));
      });
    }
    if (!Array.isArray(profile.segments) || !profile.segments.length) {
      issues.push(copy.validation.required(copy.fieldLabels.chargeSequence));
    } else {
      profile.segments.forEach((item, itemIndex) => {
        if (!SEGMENT_TYPES.includes(item?.type)) issues.push(copy.validation.required(`${copy.fieldLabels.segmentType} ${itemIndex + 1}`));
        if (!Number.isFinite(item?.height) || item.height < 0) issues.push(copy.validation.nonNegative(`${copy.fieldLabels.segmentHeight} ${itemIndex + 1}`, index + 1));
        if (item?.type === 'cartridge') {
          const cartridgeCount = Number(item.cartridge_count);
          if (!Number.isInteger(cartridgeCount) || cartridgeCount < CARTRIDGE_COUNT_MIN || cartridgeCount > CARTRIDGE_COUNT_MAX) {
            issues.push(copy.validation.countRange(CARTRIDGE_COUNT_MIN, CARTRIDGE_COUNT_MAX));
          }
        }
      });
    }
    const cordelMaxM = holeLengthM(profile);
    (profile.cordel_trechos || []).forEach((trecho, trechoIndex) => {
      const valid = Number.isFinite(trecho.start) && Number.isFinite(trecho.end)
        && trecho.start >= 0 && trecho.end > trecho.start && trecho.end <= cordelMaxM;
      if (!valid) issues.push(copy.validation.cordelRange(index + 1, trechoIndex + 1, formatDecimal(cordelMaxM, 2, lang)));
    });
    const excessCm = benchExcessCm(profile);
    if (excessCm > 0 && !options.ignoreBenchExcess) {
      issues.push(copy.validation.benchExceeded(
        index + 1,
        formatDecimal(sumSequenceHeights(profile.segments), 2, lang),
        formatDecimal(benchLimitM(profile), 2, lang),
        formatDecimal(excessCm / 100, 2, lang),
      ));
    }
  });

  return issues;
}

function fieldToStateKey(field) {
  const map = {
    polygon_name: 'polygonName',
    template_name: 'templateName',
    profile_type: 'profileType',
  };
  return map[field] || field;
}

function serializeForStorage(appState) {
  return {
    language: normalizeLanguage(appState.language || DEFAULT_LANGUAGE),
    profileType: appState.profileType,
    templateName: appState.templateName,
    polygonName: appState.polygonName,
    observation: appState.observation,
    profileCount: appState.profileCount,
    labels: clone(appState.labels),
    profiles: clone(appState.profiles),
    logo: clone(appState.logo),
    mesh: clone(appState.mesh),
  };
}

function saveStateToStorage(currentConfig, appState) {
  const storageKey = getStorageKey(currentConfig);
  const payload = {
    savedAt: new Date().toISOString(),
    request: serializeForStorage(appState),
  };

  try {
    localStorage.setItem(storageKey, JSON.stringify(payload));
    saveLanguagePreference(currentConfig, appState.language);
    seedSource = 'browser';
    updateMemoryStatus(getMemoryStatusText('browser', appState.language));
    if (dom.projectSeed) dom.projectSeed.textContent = getSeedSourceLabel('browser', appState.language);
  } catch (error) {
    showValidation([getCopy(appState.language).validation.saveFailure]);
  }
}

function readStateFromStorage(currentConfig) {
  const storageKey = getStorageKey(currentConfig);
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function clearStateStorage(currentConfig) {
  try {
    localStorage.removeItem(getStorageKey(currentConfig));
  } catch {
    /* noop */
  }
}

function updateMemoryStatus(text) {
  if (dom.memoryStatus) dom.memoryStatus.textContent = text;
}

// Cartão de aviso do painel inferior: tom 'error' (lista de pendências) ou 'success'.
function renderNotice(tone, title, items = []) {
  const list = items.length
    ? `<ul class="notice__list">${items.map((item) => `<li>${escapeXml(item)}</li>`).join('')}</ul>`
    : '';
  return `<div class="notice notice--${tone}" role="${tone === 'error' ? 'alert' : 'status'}">`
    + `<span class="notice__icon" aria-hidden="true">${tone === 'error' ? '!' : '✓'}</span>`
    + `<div class="notice__body"><p class="notice__title">${escapeXml(title)}</p>${list}</div></div>`;
}

function showValidation(issues, persist = false) {
  if (!dom.validation) return;
  if (!issues.length) {
    // Sem problemas o painel fica vazio: o aviso só aparece quando há algo a corrigir.
    dom.validation.innerHTML = '';
    toggleDownloads(true);
    if (persist && lastValidState) {
      updateMemoryStatus(getMemoryStatusText(seedSource));
    }
    return;
  }

  toggleDownloads(false);
  const messages = issues.map((issue) => (typeof issue === 'string' ? issue : issue?.message || issue?.text || String(issue)));
  dom.validation.innerHTML = renderNotice('error', getCopy().validation.fixBefore, messages);
}

// Erro de arquivo não muda o estado atual: exportação e lâmina válida continuam disponíveis.
function showFileError(message) {
  if (!dom.validation) return;
  dom.validation.innerHTML = renderNotice('error', message);
}

function toggleDownloads(enabled) {
  dom.downloadButtons?.forEach((button) => {
    button.disabled = !enabled;
  });
}

function setStatusMessage(message) {
  if (dom.validation) {
    dom.validation.innerHTML = renderNotice('success', message);
  }
}

function getTheme(templateName) {
  const resolved = resolveTemplateName(templateName, config);
  return config.templates[resolved] || config.templates['Corporate clean'];
}

function getLogoFallbackSvg() {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 72">
      <rect width="260" height="72" rx="16" fill="#FFFFFF"/>
      <rect x="12" y="12" width="236" height="4" rx="2" fill="#D71920"/>
      <text x="22" y="45" fill="#D71920" font-family="Roboto Light, sans-serif" font-size="22" font-weight="300">OPENBLAST</text>
      <text x="22" y="60" fill="#66707e" font-family="Roboto Light, sans-serif" font-size="10" font-weight="300">PROFILE STUDIO</text>
    </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

async function loadLogo(path) {
  try {
    const response = await fetch(path, { cache: 'force-cache' });
    if (!response.ok) throw new Error('logo not found');
    const blob = await response.blob();
    return await blobToDataUrl(blob);
  } catch {
    return getLogoFallbackSvg();
  }
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function fitFontSize(text, maxWidth, startSize, family = `'Roboto Light', sans-serif`, weight = 300, minSize = 12) {
  for (let size = startSize; size >= minSize; size -= 1) {
    if (measureTextWidth(text, size, family, weight) <= maxWidth) return size;
  }
  return minSize;
}

function measureTextWidth(text, size, family, weight = 300) {
  if (!measureCtx) return text.length * size * 0.55;
  measureCtx.font = `${weight} ${size}px ${family}`;
  return measureCtx.measureText(text).width;
}

function wrapText(text, maxWidth, size, family = `'Roboto Light', sans-serif`, weight = 300) {
  const words = String(text ?? '').trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const lines = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (measureTextWidth(candidate, size, family, weight) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }

  if (current) lines.push(current);
  return lines;
}

function textBlock(x, y, lines, options = {}) {
  const { size = 16, weight = 300, fill = '#1F2937', family = `'Roboto Light', sans-serif`, lineHeight = 1.28, anchor = 'start', italic = false } = options;
  const dy = size * lineHeight;
  return `<text x="${x}" y="${y}" fill="${fill}" font-family="${family}" font-size="${size}" font-weight="300"${italic ? ' font-style="italic"' : ''} text-anchor="${anchor}">${lines.map((line, index) => `<tspan x="${x}" dy="${index === 0 ? 0 : dy}">${escapeXml(line)}</tspan>`).join('')}</text>`;
}

function iconDiameter(x, y, size, color) {
  const r = size / 2;
  const cx = x + r;
  const cy = y + r;
  return `<g fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="${cx}" cy="${cy}" r="${r - 2}"/><path d="M${cx - r + 6} ${cy} H${cx + r - 6}"/><path d="M${cx} ${cy - r + 6} V${cy + r - 6}"/></g>`;
}

function iconHeight(x, y, size, color) {
  const r = size / 2;
  const cx = x + r;
  return `<g fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M${cx} ${y + 2} V${y + size - 2}"/><path d="M${cx} ${y + 2} l-5 8 h10 Z" fill="${color}" stroke="none"/><path d="M${cx} ${y + size - 2} l-5 -8 h10 Z" fill="${color}" stroke="none"/></g>`;
}

function iconSubdrill(x, y, size, color) {
  const cx = x + size / 2;
  return `<g fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M${cx} ${y + 2} V${y + size - 5}"/><path d="M${cx} ${y + size - 5} l-5 -8 h10 Z" fill="${color}" stroke="none"/></g>`;
}

function iconStem(x, y, size, color) {
  return `<rect x="${x + 3}" y="${y + 5}" width="${size - 6}" height="${size - 10}" rx="3" fill="none" stroke="${color}" stroke-width="2"/>`;
}

function iconBlastbag(x, y, size, color) {
  return `<rect x="${x + 3}" y="${y + 7}" width="${size - 6}" height="${size - 14}" rx="7" fill="#2F343B" stroke="${color}" stroke-width="1.5"/>`;
}

function iconAirdeck(x, y, size, color) {
  const lines = [];
  for (let yy = y + 8; yy <= y + size - 8; yy += 4) lines.push(`<line x1="${x + 6}" y1="${yy}" x2="${x + size - 6}" y2="${yy}" stroke="${color}" stroke-width="1"/>`);
  return `<rect x="${x + 3}" y="${y + 6}" width="${size - 6}" height="${size - 12}" rx="3" fill="none" stroke="${color}" stroke-width="2"/>${lines.join('')}`;
}

function iconInclination(x, y, size, color) {
  return `<g fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M${x + 3} ${y + size - 3} H${x + size - 3}"/><path d="M${x + 3} ${y + size - 3} L${x + size - 5} ${y + 5}"/></g>`;
}

function iconAzimuth(x, y, size, color) {
  const cx = x + size / 2;
  const cy = y + size / 2;
  return `<g fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="${cx}" cy="${cy}" r="${size / 2 - 3}"/><path d="M${cx} ${cy} L${cx + 7} ${cy - 6}"/><path d="M${cx} ${cy} L${cx - 4} ${cy + 7}"/></g>`;
}

function iconDensity(x, y, size, color) {
  const cx = x + size / 2;
  const cy = y + size / 2;
  return `<g fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M${cx} ${y + 3} C${cx + 8} ${y + 14}, ${cx + 8} ${y + 20}, ${cx} ${y + size - 3} C${cx - 8} ${y + 20}, ${cx - 8} ${y + 14}, ${cx} ${y + 3} Z" fill="${color}" stroke="none"/></g>`;
}

function iconInitiator(x, y, size, color) {
  const cx = x + size / 2;
  const cy = y + size / 2;
  return `<g fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M${cx} ${y + 3} V${y + size - 3}"/><circle cx="${cx}" cy="${cy}" r="${Math.max(3, size / 4)}" fill="#FFFFFF"/></g>`;
}

function iconBooster(x, y, size, color) {
  return `<g fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round"><rect x="${x + 4}" y="${y + 3}" width="${size - 8}" height="${size - 6}" rx="3" fill="${color}"/><path d="M${x + 7} ${y + 6} V${y + size - 6}" stroke="#FFFFFF" stroke-width="1.2" opacity="0.75"/></g>`;
}

function renderMetricRow({ x, y, w, h, label, value, kind, color, theme, alternate, compact }) {
  const rowFill = alternate ? '#F9FAFB' : 'transparent';
  const narrow = !compact && w < 300;
  const iconSize = compact ? 16 : (narrow ? 20 : 26);
  const iconX = x + (narrow ? 2 : 10);
  const iconY = y + (h - iconSize) / 2;
  const labelX = x + (narrow ? 28 : 46);
  const labelY = y + (compact ? h / 2 + 4 : h / 2 - 4);
  const valueFont = compact ? 15 : fitFontSize(value, w - (narrow ? 30 : 60), 17, `'Roboto Light', sans-serif`, 300, 11);
  const labelFont = compact ? 12.5 : (narrow ? 11.5 : 13);
  const valueY = y + (compact ? h / 2 + 4 : h / 2 + 13);
  const rightValue = value;
  const valueWidth = measureTextWidth(rightValue, valueFont, `'Roboto Light', sans-serif`, 300);
  const valueX = narrow ? labelX : x + w - 14 - valueWidth;

  const icons = {
    diameter: iconDiameter(iconX, iconY, iconSize, color),
    height: iconHeight(iconX, iconY, iconSize, color),
    subdrill: iconSubdrill(iconX, iconY, iconSize, color),
    stemming: iconStem(iconX, iconY, iconSize, color),
    blastbag: iconBlastbag(iconX, iconY, iconSize, color),
    airdeck: iconAirdeck(iconX, iconY, iconSize, color),
    inclination: iconInclination(iconX, iconY, iconSize, color),
    azimuth: iconAzimuth(iconX, iconY, iconSize, color),
    density: iconDensity(iconX, iconY, iconSize, color),
    column: iconStem(iconX, iconY, iconSize, color),
    initiator: iconInitiator(iconX, iconY, iconSize, color),
    booster: iconBooster(iconX, iconY, iconSize, color),
  };

  return `
    <g>
      ${rowFill !== 'transparent' ? `<rect x="${x}" y="${y}" width="${w}" height="${h - 1}" fill="${rowFill}"/>` : ''}
      ${icons[kind] || iconStem(iconX, iconY, iconSize, color)}
      <text x="${labelX}" y="${labelY}" fill="${theme.muted}" font-family="Roboto Light, sans-serif" font-size="${labelFont}" font-weight="300" letter-spacing="${narrow ? '0' : '0.04em'}">${escapeXml(label.toUpperCase())}</text>
      <text x="${valueX}" y="${valueY}" fill="${theme.title}" font-family="Roboto Light, sans-serif" font-size="${valueFont}" font-weight="300">${escapeXml(rightValue)}</text>
      <line x1="${x + 6}" y1="${y + h - 1}" x2="${x + w - 6}" y2="${y + h - 1}" stroke="#E9EBED" stroke-width="0.5"/>
    </g>`;
}

function buildChargeSegments(profile, accent) {
  const normalizedSegments = normalizeSegments(profile.segments, profile, []);
  const stem = sumSegmentsByType(normalizedSegments, 'stemming');
  const sub = Math.max(profile.subperfuracao, 0);
  const bb = sumSegmentsByType(normalizedSegments, 'blastbag');
  const ad = sumSegmentsByType(normalizedSegments, 'airdeck');
  // Cartuchos são carga explosiva, assim como a coluna de carga. Mantê-los
  // nesta soma deixa os indicadores e a pré-visualização coerentes.
  const charge = sumSegmentsByType(normalizedSegments, 'column')
    + sumSegmentsByType(normalizedSegments, 'cartridge');
  const segments = normalizedSegments.map((item, itemIndex) => ({
    key: `${item.type}-${itemIndex}`,
    type: item.type,
    value: item.height,
    has_booster: Boolean(item.has_booster),
    has_nonel: Boolean(item.has_nonel),
    has_electric: Boolean(item.has_electric),
    cartridge_count: clampInteger(item.cartridge_count, CARTRIDGE_COUNT_MIN, CARTRIDGE_COUNT_MAX, CARTRIDGE_COUNT_MIN),
    color: item.type === 'blastbag' ? '#1F2937' : (item.type === 'stemming' ? '#C8CDD5' : accent),
  }));
  if (sub > 0) segments.push({ key: 'subdrill', type: 'subdrill', value: sub, color: '#4B5563' });

  return { segments, stem, sub, bb, ad, charge };
}

// Iniciador do perfil = união dos decks marcados (NE e/ou E) em colunas e cartuchos.
function deckInitiatorKey(profile) {
  const decks = (profile.segments || []).filter((item) => item.type === 'column' || item.type === 'cartridge');
  const nonel = decks.some((item) => item.has_nonel);
  const electric = decks.some((item) => item.has_electric);
  if (nonel && electric) return 'both';
  if (nonel) return 'brinel';
  if (electric) return 'dvt';
  return 'none';
}

// Massa de emulsão (kg) nas colunas de carga: volume do furo × densidade.
// Densidade em g/cm³ equivale a t/m³; ×1000 converte para kg/m³.
// Massa de emulsão (kg) de um trecho de coluna com a altura dada, para o diâmetro e a densidade do perfil.
function emulsionKgForHeight(profile, heightM) {
  const radiusM = Math.max(normalizeNumber(profile.diametro_furo, 0), 0) / 2000;
  const densityKgM3 = Math.max(normalizeNumber(profile.densidade, 0), 0) * 1000;
  return Math.PI * radiusM * radiusM * Math.max(heightM, 0) * densityKgM3;
}

// Massa de brita (kg) de um tampão com a altura dada: volume do furo × densidade da brita (planilha Brita.xlsx).
function gravelKgForHeight(profile, heightM) {
  const radiusM = Math.max(normalizeNumber(profile.diametro_furo, 0), 0) / 2000;
  const densityKgM3 = config?.stemming?.gravel_density_kg_m3 ?? FALLBACK_CONFIG.stemming.gravel_density_kg_m3;
  return Math.PI * radiusM * radiusM * Math.max(heightM, 0) * densityKgM3;
}

// Total de emulsão do perfil: soma das colunas de carga (os decks somam o mesmo valor).
function emulsionChargeKg(profile) {
  return emulsionKgForHeight(profile, sumSegmentsByType(profile.segments, 'column'));
}

function segmentDisplayLabel(type, lang = getActiveLanguage()) {
  const copy = getCopy(lang);
  const configuredLabel = state?.labels?.[type];
  const defaultLabel = copy.labels?.[type] || copy.fieldLabels?.[type] || type;
  if (configuredLabel && configuredLabel !== defaultLabel) return shortText(configuredLabel, 9);

  const labels = {
    'pt-BR': { stemming: 'Tamp. Brit.', column: 'Carga', cartridge: 'Cart.', blastbag: 'B.Ar', airdeck: 'Deck', subdrill: 'Sub.' },
    es: { stemming: 'Taco', column: 'Carga', cartridge: 'Cart.', blastbag: 'B.Aire', airdeck: 'Deck', subdrill: 'Subp.' },
    en: { stemming: 'Stem', column: 'Charge', cartridge: 'Ctg.', blastbag: 'Bag', airdeck: 'Deck', subdrill: 'Sub.' },
    'zh-CN': { stemming: '堵塞', column: '装药', cartridge: '药卷', blastbag: '气袋', airdeck: '空气段', subdrill: '超钻' },
  };
  return labels[lang]?.[type] || shortText(defaultLabel, 9);
}

// Furo em corte: boca aberta no nível do terreno, paredes retas, fundo plano e rocha hachurada.
function renderHoleOutline({ x1, x2, top, bottom, theme, compact, index }) {
  const ground = compact ? 8 : 14;
  const depth = compact ? 5 : 6;
  const step = compact ? 4 : 5;
  const hatch = (from, to, y) => {
    let lines = '';
    for (let x = from; x + depth <= to + 0.5; x += step) {
      lines += `<line x1="${x + depth}" y1="${y}" x2="${x}" y2="${y + depth}" stroke="${theme.muted}" stroke-width="0.8"/>`;
    }
    return lines;
  };
  return `<g class="hole-outline" pointer-events="none">
    <defs><linearGradient id="hole-shade-${index}" x1="0" x2="1" y1="0" y2="0"><stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/><stop offset="22%" stop-color="#FFFFFF" stop-opacity="0.16"/><stop offset="55%" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="100%" stop-color="#0F172A" stop-opacity="0.3"/></linearGradient></defs>
    <rect x="${x1}" y="${top}" width="${x2 - x1}" height="${bottom - top}" fill="url(#hole-shade-${index})"/>
    ${hatch(x1 - ground, x1, top)}${hatch(x2, x2 + ground, top)}${hatch(x1 - depth, x2 + depth, bottom)}
    <path d="M ${x1 - ground} ${top} H ${x1} V ${bottom} H ${x2} V ${top} H ${x2 + ground}" fill="none" stroke="${theme.title}" stroke-width="2" stroke-linejoin="miter"/>
  </g>`;
}

function renderProfileCard(profile, theme, box, compact, index) {
  const lang = getActiveLanguage();
  const copy = getCopy(lang);
  const { x, y, w, h } = box;
  const accentInfo = KIND_ACCENTS[profile.kind] || KIND_ACCENTS.personalizado;
  const accent = profile.color || accentInfo.accent;
  const name = shortText(profile.name || defaultProfileName(lang, index), compact ? 18 : 22).toUpperCase();
  const badgeLetter = (() => {
    const parts = String(profile.name || '').trim().split(/\s+/);
    if (parts.length && parts[parts.length - 1].length === 1 && parts[parts.length - 1] === parts[parts.length - 1].toUpperCase()) return parts[parts.length - 1];
    return String(profile.name || '?').trim()[0]?.toUpperCase() || '?';
  })();

  const narrow = !compact && w < 500;
  const titleSize = compact ? 21 : 25;
  const subSize = compact ? 13 : 15;
  const badgeR = compact ? 13 : 15;
  const badgeCx = x + 16 + badgeR;
  const badgeCy = y + 24;
  const profileTitleY = y + 32;
  const dividerY = y + 44;
  const contentTop = y + 62;
  const contentBottomPad = compact ? 14 : 22;
  const compactDrawingW = w >= 700 ? 250 : 210;
  const compactInfoX = w >= 700 ? 282 : 244;
  const drawingBox = compact
    ? { x: x + 18, y: contentTop, w: compactDrawingW, h: h - (contentTop - y) - contentBottomPad }
    : { x: x + (narrow ? 24 : 34), y: contentTop, w: narrow ? 140 : 160, h: h - (contentTop - y) - contentBottomPad };
  const infoBox = compact
    ? { x: x + compactInfoX, y: contentTop, w: w - compactInfoX - 24, h: h - (contentTop - y) - contentBottomPad }
    : { x: x + (narrow ? 242 : 296), y: contentTop, w: w - (narrow ? 244 : 324), h: h - (contentTop - y) - contentBottomPad };
  const left = drawingBox.x;
  const top = drawingBox.y;
  const right = drawingBox.x + drawingBox.w;
  const bottom = drawingBox.y + drawingBox.h;
  const cx = left + drawingBox.w / 2;
  const cylW = compact ? 34 : (narrow ? 52 : 60);
  const cylX1 = cx - cylW / 2;
  const cylX2 = cx + cylW / 2;
  const holeTop = top + (compact ? 24 : 34);
  const holeBottom = bottom - (compact ? 20 : 28);
  const holeH = holeBottom - holeTop;
  const collarY = holeTop - (compact ? 10 : 14);
  const { segments: segmentData, stem, bb, ad, charge } = buildChargeSegments(profile, accent);
  const cartridgeSegments = segmentData.filter((segment) => segment.type === 'cartridge' && segment.value > 0);
  const cartridgeMeasure = cartridgeSegments.length
    ? `${formatDecimal(cartridgeSegments.reduce((sum, segment) => sum + segment.value, 0), 2, lang)} m • ${cartridgeSegments.map((segment) => `${segment.cartridge_count}x`).join(' + ')}`
    : '';
  const hasBooster = segmentData.some((segment) => (segment.type === 'column' || segment.type === 'cartridge') && segment.has_booster);
  const trimParenthetical = (value) => String(value || '').replace(/\s*\([^)]*\)$/, '');
  const initiatorLabels = {
    none: copy.fieldLabels.initiatorNone,
    brinel: trimParenthetical(copy.fieldLabels.initiatorBrinel),
    dvt: copy.fieldLabels.initiatorDVT,
    both: trimParenthetical(copy.fieldLabels.initiatorBoth),
  };
  const initiatorLabel = initiatorLabels[deckInitiatorKey(profile)];
  const boosterLabel = trimParenthetical(copy.fieldLabels.hasBooster);
  const total = Math.max(segmentData.reduce((sum, item) => sum + Math.max(item.value, 0), 0), 0.01);

  let yCur = holeTop;
  const segmentMarkup = [];
  const measurementItems = [];
  const cL = compact ? 1 : 2;
  const gapX = compact ? 1 : 2;
  for (const segment of segmentData) {
    const { key, type, value: segVal, color: segColor } = segment;
    if (segVal <= 0) continue;
    const segH = Math.max(1, holeH * (segVal / total));
    const y2 = type === 'subdrill' ? holeBottom : yCur + segH;
    const midY = (yCur + y2) / 2;
    const segAttrs = `data-profile="${index}" data-segment-key="${key}" data-segment-type="${type}" style="cursor:pointer"`;
    if (type === 'stemming') {
      let dots = '';
      const cols = Math.floor((cylW - gapX * 2) / (compact ? 5 : 6));
      const rows = Math.max(1, Math.floor((y2 - yCur) / (compact ? 4 : 5)));
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const dx = cylX1 + gapX + c * (compact ? 5 : 6) + (r % 2 ? (compact ? 2.5 : 3) : 0);
          const dy = yCur + cL + r * (compact ? 4 : 5);
          if (dy < y2 - cL) {
            const shade = r % 4 === 0 ? '#9CA3AF' : (r % 4 === 1 ? '#A8B0BC' : (r % 4 === 2 ? '#B4BCC6' : '#C0C8D0'));
            dots += `<circle cx="${dx}" cy="${dy}" r="${compact ? 1.5 : 2}" fill="${shade}"/>`;
          }
        }
      }
      segmentMarkup.push(`<rect ${segAttrs} x="${cylX1}" y="${yCur}" width="${cylW}" height="${y2 - yCur}" fill="#D1D5DB" rx="0"/>${dots}`);
    } else if (type === 'airdeck') {
      let hatch = '';
      const step = compact ? 5 : 6;
      for (let yy = yCur + cL; yy < y2; yy += step) {
        hatch += `<line x1="${cylX1 + gapX}" y1="${yy}" x2="${cylX2 - gapX}" y2="${yy}" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="4 2"/>`;
      }
      segmentMarkup.push(`<rect ${segAttrs} x="${cylX1}" y="${yCur}" width="${cylW}" height="${y2 - yCur}" fill="#F8FAFC" rx="0"/>${hatch}`);
    } else if (type === 'blastbag') {
      segmentMarkup.push(`<rect ${segAttrs} x="${cylX1 + gapX}" y="${yCur}" width="${cylW - gapX * 2}" height="${y2 - yCur}" fill="#1F2937" rx="1"/>`);
    } else if (type === 'column') {
      const colLight = mixHex(accent, '#FFFFFF', 0.25);
      const colDark = mixHex(accent, '#000000', 0.15);
      segmentMarkup.push(`<defs><linearGradient id="grad-${index}-${key}" x1="0" x2="1" y1="0" y2="0"><stop offset="0%" stop-color="${colLight}"/><stop offset="25%" stop-color="${accent}"/><stop offset="100%" stop-color="${colDark}"/></linearGradient></defs><rect ${segAttrs} x="${cylX1}" y="${yCur}" width="${cylW}" height="${y2 - yCur}" fill="url(#grad-${index}-${key})" rx="0"/>`);
    } else if (type === 'cartridge') {
      const innerW = cylW * 0.5;
      const innerH = Math.max(6, y2 - yCur);
      const innerY = yCur;
      const count = clampInteger(segment.cartridge_count, CARTRIDGE_COUNT_MIN, CARTRIDGE_COUNT_MAX, CARTRIDGE_COUNT_MIN);
      const laneGap = count > 1 ? (compact ? 1.2 : 2) : 0;
      const maxGroupW = Math.min(cylW - gapX * 2, cylW * (compact ? 0.82 : 0.78));
      const laneW = Math.max(compact ? 4 : 6, Math.min(innerW, (maxGroupW - laneGap * (count - 1)) / count));
      const groupW = laneW * count + laneGap * (count - 1);
      const startX = cx - groupW / 2;
      const cartridgeRects = [];
      for (let ci = 0; ci < count; ci += 1) {
        const cartridgeX = startX + ci * (laneW + laneGap);
        cartridgeRects.push(`<rect ${segAttrs} x="${cartridgeX}" y="${innerY}" width="${laneW}" height="${innerH}" rx="${compact ? 2 : 3}" fill="#FFF8E7" stroke="#374151" stroke-width="${compact ? 0.9 : 1.2}"/>`);
        cartridgeRects.push(`<line x1="${cartridgeX + laneW * 0.28}" y1="${innerY + 1}" x2="${cartridgeX + laneW * 0.28}" y2="${innerY + innerH - 1}" stroke="#D1D5DB" stroke-width="${compact ? 0.6 : 0.9}" opacity="0.95"/>`);
      }
      segmentMarkup.push(cartridgeRects.join(''));
    } else {
      segmentMarkup.push(`<rect ${segAttrs} x="${cylX1}" y="${yCur}" width="${cylW}" height="${y2 - yCur}" fill="#6B7280" rx="0"/>`);
    }

    measurementItems.push({
      type,
      value: segVal,
      cartridgeCount: type === 'cartridge'
        ? clampInteger(segment.cartridge_count, CARTRIDGE_COUNT_MIN, CARTRIDGE_COUNT_MAX, CARTRIDGE_COUNT_MIN)
        : null,
      y1: yCur,
      y2,
      midY,
    });
    yCur = y2;
  }

  const measureX = cylX2 + (compact ? 5 : 9);
  const measureCap = compact ? 2.5 : 4;
  const measureLabelX = measureX + measureCap + (compact ? 3 : 5);
  const measureLabelWidth = Math.max(0, infoBox.x - (compact ? 6 : 12) - measureLabelX);
  const labelMinY = holeTop + 8;
  const labelMaxY = holeBottom - 8;
  const labelCount = measurementItems.length;
  measurementItems.forEach((item) => {
    item.sourceMidY = item.midY;
  });
  if (labelCount > 1 && labelMaxY > labelMinY) {
    const requestedGap = compact ? 16 : (narrow ? 34 : 19);
    const gap = Math.min(requestedGap, (labelMaxY - labelMinY) / (labelCount - 1));
    let positions = measurementItems.map((item) => clamp(item.midY, labelMinY, labelMaxY));
    if (gap < requestedGap) {
      positions = measurementItems.map((_, itemIndex) => labelMinY + gap * itemIndex);
    } else {
      for (let itemIndex = 1; itemIndex < positions.length; itemIndex += 1) {
        positions[itemIndex] = Math.max(positions[itemIndex], positions[itemIndex - 1] + gap);
      }
      if (positions[positions.length - 1] > labelMaxY) {
        positions[positions.length - 1] = labelMaxY;
        for (let itemIndex = positions.length - 2; itemIndex >= 0; itemIndex -= 1) {
          positions[itemIndex] = Math.min(positions[itemIndex], positions[itemIndex + 1] - gap);
        }
        if (positions[0] < labelMinY) {
          positions = measurementItems.map((_, itemIndex) => labelMinY + gap * itemIndex);
        }
      }
    }
    measurementItems.forEach((item, itemIndex) => {
      item.midY = positions[itemIndex];
    });
  }
  measurementItems.forEach((item, itemIndex) => {
    const previousGap = itemIndex > 0 ? item.midY - measurementItems[itemIndex - 1].midY : Infinity;
    const nextGap = itemIndex < labelCount - 1 ? measurementItems[itemIndex + 1].midY - item.midY : Infinity;
    const nearestGap = Math.min(previousGap, nextGap);
    item.labelMaxFontSize = Number.isFinite(nearestGap)
      ? Math.min(14, nearestGap / 1.3)
      : 14;
    item.labelMaxFontSize = Math.max(compact ? 8 : 8.5, item.labelMaxFontSize);
  });
  const measurementMarkup = measurementItems.map((item) => {
    const segmentHeight = item.y2 - item.y1;
    // Cada coluna de carga mostra a massa de emulsão do próprio deck, além do total do perfil.
    // Cada deck mostra a massa do próprio material: emulsão na coluna de carga e brita no tampão.
    const deckKgValue = item.type === 'column'
      ? emulsionKgForHeight(profile, item.value)
      : (item.type === 'stemming' ? gravelKgForHeight(profile, item.value) : null);
    const deckKg = deckKgValue === null ? '' : ` · ${formatDecimal(deckKgValue, 1, lang)} kg`;
    const detailedLabel = `${segmentDisplayLabel(item.type, lang)} ${formatDecimal(item.value, 2, lang)}m${item.cartridgeCount ? ` · ${item.cartridgeCount}x` : ''}${deckKg}`;
    const shortLabel = `${formatDecimal(item.value, 2, lang)}m${item.cartridgeCount ? ` · ${item.cartridgeCount}x` : ''}${deckKg}`;
    const minFontSize = compact ? Math.min(9.5, item.labelMaxFontSize) : 12;
    const label = measureTextWidth(detailedLabel, minFontSize, `'Roboto Light', sans-serif`, 300) <= measureLabelWidth
      ? detailedLabel
      : shortLabel;
    const canShowLabel = segmentHeight > 0
      && measureTextWidth(label, minFontSize, `'Roboto Light', sans-serif`, 300) <= measureLabelWidth;
    const fontSize = canShowLabel
      ? fitFontSize(label, measureLabelWidth, item.labelMaxFontSize, `'Roboto Light', sans-serif`, 300, minFontSize)
      : 0;

    const rules = `<line x1="${measureX}" y1="${item.y1}" x2="${measureX}" y2="${item.y2}" stroke="${theme.muted}" stroke-width="${compact ? 0.7 : 0.9}"/><line x1="${measureX - measureCap}" y1="${item.y1}" x2="${measureX + measureCap}" y2="${item.y1}" stroke="${theme.muted}" stroke-width="${compact ? 0.7 : 0.9}"/><line x1="${measureX - measureCap}" y1="${item.y2}" x2="${measureX + measureCap}" y2="${item.y2}" stroke="${theme.muted}" stroke-width="${compact ? 0.7 : 0.9}"/>`;
    // Cartão estreito: metros e massa em duas linhas, para caber com letra legível.
    if (narrow) {
      const lines = shortLabel.split(' · ');
      const size = Math.min(14, fitFontSize(lines.reduce((a, b) => (a.length > b.length ? a : b)), measureLabelWidth, 14, `'Roboto Light', sans-serif`, 300, 11));
      const tspans = lines.map((text, i) => `<tspan x="${measureLabelX}" y="${item.midY + (i - (lines.length - 1) / 2) * (size + 2)}">${escapeXml(text)}</tspan>`).join('');
      return `<g class="segment-measurement" pointer-events="none">${rules}<text fill="${theme.title}" font-family="Roboto Light, sans-serif" font-size="${size}" font-weight="300" dominant-baseline="middle">${tspans}</text></g>`;
    }
    return `<g class="segment-measurement" pointer-events="none">${rules}${fontSize ? `<text x="${measureLabelX}" y="${item.midY}" text-anchor="start" fill="${theme.title}" font-family="Roboto Light, sans-serif" font-size="${fontSize}" font-weight="300" dominant-baseline="middle">${escapeXml(label)}</text>` : ''}</g>`;
  }).join('');

  const subdrillStartY = measurementItems.find((item) => item.type === 'subdrill')?.y1 ?? holeBottom;
  const bankDimensionX = compact ? left + 12 : left - 12;
  const bankLabelX = compact ? left + 5 : left - 18;
  const bankDimensionBottom = Math.min(Math.max(subdrillStartY, holeTop), holeBottom);
  const bankDimensionMarkup = bankDimensionBottom - holeTop >= 2
    ? `<g class="bank-measurement" pointer-events="none"><line x1="${bankDimensionX}" y1="${holeTop}" x2="${bankDimensionX}" y2="${bankDimensionBottom}" stroke="${theme.muted}" stroke-width="${compact ? 0.7 : 0.8}"/><line x1="${bankDimensionX - 4}" y1="${holeTop}" x2="${bankDimensionX + 4}" y2="${holeTop}" stroke="${theme.muted}" stroke-width="${compact ? 0.7 : 0.8}"/><line x1="${bankDimensionX - 4}" y1="${bankDimensionBottom}" x2="${bankDimensionX + 4}" y2="${bankDimensionBottom}" stroke="${theme.muted}" stroke-width="${compact ? 0.7 : 0.8}"/><text x="${bankLabelX}" y="${(holeTop + bankDimensionBottom) / 2}" fill="${theme.muted}" font-family="Roboto Light, sans-serif" font-size="${compact ? 11 : 13}" font-weight="300" text-anchor="end" transform="rotate(-90, ${bankLabelX}, ${(holeTop + bankDimensionBottom) / 2})">${formatDecimal(profile.altura_banco, 2, lang)} m</text></g>`
    : '';

  const cordelTrechos = (profile.cordel_trechos || []).filter((trecho) => trecho.end > trecho.start);
  const cordelTag = cordelTrechos.length
    ? `NP ${Math.round(profile.cordel_gramatura)} • ${cordelTrechos.map((trecho) => `${formatDecimal(trecho.start, 2, lang)}–${formatDecimal(trecho.end, 2, lang)} m`).join(' • ')}`
    : '';
  const labels = labelSet();
  const metricRows = [
    ['diameter', fieldLabel('diameter', lang), `${Math.round(profile.diametro_furo)} mm`, 'diameter'],
    ['height', fieldLabel('height', lang), `${formatDecimal(profile.altura_banco, 2, lang)} m`, 'height'],
    ['subdrill', labels.subdrill, `${formatDecimal(profile.subperfuracao)} m`, 'subdrill'],
    ['stemming', labels.stemming, `${formatDecimal(stem)} m`, 'stemming'],
    ...(bb > 0 ? [['blastbag', labels.blastbag, `${formatDecimal(bb)} m`, 'blastbag']] : []),
    ...(ad > 0 ? [['airdeck', labels.airdeck, `${formatDecimal(ad)} m`, 'airdeck']] : []),
    ['charge', labels.column, `${formatDecimal(charge)} m`, 'column'],
    ...(cartridgeMeasure ? [['cartridge', labels.cartridge, cartridgeMeasure, 'column']] : []),
    ['emulsion', fieldLabel('emulsion', lang), `${formatDecimal(emulsionChargeKg(profile), 1, lang)} kg`, 'column'],
    ['initiator', copy.fieldLabels.initiator, initiatorLabel, 'initiator'],
    ...(hasBooster ? [['booster', boosterLabel, `${formatDecimal(profile.booster_weight, 0, lang)} g`, 'booster']] : []),
    ...(cordelTag ? [['cordel', copy.fieldLabels.cordel, cordelTag, 'cordel']] : []),
    ['inclination', fieldLabel('inclination', lang), `${formatDecimal(profile.inclinacao, 1, lang)}°`, 'inclination'],
    ['azimuth', fieldLabel('azimuth', lang), `${formatDecimal(profile.azimute, 1, lang)}°`, 'azimuth'],
    ['density', fieldLabel('density', lang), `${formatDecimal(profile.densidade, 2, lang)} g/cm3`, 'density'],
  ];

  const metricGroups = [
    { title: copy.svg.groups.hole, keys: ['diameter', 'height', 'subdrill', 'stemming', 'blastbag', 'airdeck', 'charge', 'cartridge', 'emulsion'] },
    { title: copy.svg.groups.initiation, keys: ['initiator', 'booster', 'cordel'] },
    { title: copy.svg.groups.orientation, keys: ['inclination', 'azimuth', 'density'] },
  ]
    .map((group) => ({ ...group, rows: metricRows.filter((row) => group.keys.includes(row[0])) }))
    .filter((group) => group.rows.length);
  const headerOffset = compact ? 36 : 46;
  const groupHeadH = compact ? 0 : 22;
  const groupGap = compact ? 6 : 10;
  const availableRowsH = infoBox.h - headerOffset - 12 - metricGroups.length * (groupHeadH + groupGap);
  const rowHeight = compact
    ? Math.min(26, Math.max(18, availableRowsH / metricRows.length))
    : Math.min(44, Math.max(30, availableRowsH / metricRows.length));
  let cursorY = infoBox.y + headerOffset;
  let rowIndex = 0;
  const rowsMarkup = metricGroups.map((group, groupIndex) => {
    const groupLabel = compact
      ? ''
      : `<text x="${infoBox.x + 16}" y="${cursorY + 16}" fill="${accent}" font-family="Roboto Light, sans-serif" font-size="14" font-weight="300" letter-spacing="${narrow ? '0' : '0.06em'}">${escapeXml(group.title.toUpperCase())}</text>`;
    cursorY += groupHeadH;
    const rows = group.rows.map((row) => {
      const markup = renderMetricRow({
        x: infoBox.x + 8,
        y: cursorY,
        w: infoBox.w - 16,
        h: rowHeight,
        label: row[1],
        value: row[2],
        kind: row[3],
        color: accent,
        theme,
        alternate: rowIndex % 2 === 1,
        compact,
      });
      cursorY += rowHeight;
      rowIndex += 1;
      return markup;
    }).join('');
    const isLast = groupIndex === metricGroups.length - 1;
    const divider = compact && !isLast
      ? `<line x1="${infoBox.x + 12}" y1="${cursorY + groupGap / 2}" x2="${infoBox.x + infoBox.w - 12}" y2="${cursorY + groupGap / 2}" stroke="#D1D5DB" stroke-width="0.8"/>`
      : '';
    cursorY += groupGap;
    return groupLabel + rows + divider;
  }).join('');

  const profileSubtitle = `${kindLabel(profile.kind).toUpperCase()}  •  ${Math.round(profile.diametro_furo)} MM`;
  const nameWidth = measureTextWidth(name, titleSize, `'Roboto Light', sans-serif`, 300);
  return `
    <circle cx="${badgeCx}" cy="${badgeCy}" r="${badgeR}" fill="${accent}"/>
    <text x="${badgeCx}" y="${badgeCy + badgeR * 0.36}" fill="#FFFFFF" text-anchor="middle" font-family="Roboto Light, sans-serif" font-size="${badgeR * 0.95}" font-weight="300">${escapeXml(badgeLetter)}</text>
    <text x="${badgeCx + badgeR + 12}" y="${profileTitleY}" fill="${accent}" font-family="Roboto Light, sans-serif" font-size="${titleSize}" font-weight="300">${escapeXml(name)}</text>
    <text x="${badgeCx + badgeR + 24 + nameWidth}" y="${profileTitleY}" fill="${theme.muted}" font-family="Roboto Light, sans-serif" font-size="${subSize}" font-weight="300">${escapeXml(profileSubtitle)}</text>
    <rect x="${x + 16}" y="${dividerY}" width="${w - 32}" height="2" fill="${accent}"/>

    ${segmentMarkup.join('')}
    ${renderHoleOutline({ x1: cylX1, x2: cylX2, top: holeTop, bottom: holeBottom, theme, compact, index })}
    ${bankDimensionMarkup}
    ${(() => {
      const overlay = [];
      // Reforçador: cartucho cilíndrico ilustrado como retângulo vertical
      // vermelho. A proporção segue o produto real: 129,5 mm × Ø59,1 mm.
      const boosterDiameterMm = 59.1;
      const boosterHeightMm = 129.5;
      const naturalBoosterWidth = clamp(
        cylW * (boosterDiameterMm / Math.max(normalizeNumber(profile.diametro_furo, 140), 1)),
        compact ? 7 : 9,
        cylW * 0.72,
      );
      const naturalBoosterHeight = naturalBoosterWidth * (boosterHeightMm / boosterDiameterMm);
      const boosters = [];
      let accY = holeTop;
      for (let si = 0; si < segmentData.length; si++) {
        const seg = segmentData[si];
        const sv = Math.max(seg.value, 0);
        const segH = holeH * (sv / total);
        const segStart = accY;
        const segEnd = seg.type === 'subdrill' ? holeBottom : accY + segH;
        if ((seg.type === 'column' || seg.type === 'cartridge') && seg.has_booster) {
          const safeMargin = compact ? 2 : 3;
          const availableHeight = Math.max(0, segEnd - segStart - safeMargin * 2);
          const scale = Math.min(1, availableHeight / naturalBoosterHeight);
          const boostH = naturalBoosterHeight * scale;
          const boostW = naturalBoosterWidth * scale;
          if (boostH >= (compact ? 5 : 7) && boostW >= (compact ? 3 : 4)) {
            boosters.push({
              x: cx - boostW / 2,
              y: segEnd - safeMargin - boostH,
              width: boostW,
              height: boostH,
            });
          }
        }
        accY = segEnd;
      }
      if (boosters.length > 0) {
        overlay.push(`<defs><linearGradient id="booster-red-${index}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FF5A63"/><stop offset="45%" stop-color="#E30613"/><stop offset="100%" stop-color="#A80E18"/></linearGradient></defs>`);
      }
      for (const booster of boosters) {
        overlay.push(`<rect x="${booster.x}" y="${booster.y}" width="${booster.width}" height="${booster.height}" rx="${compact ? 1.2 : 1.8}" fill="url(#booster-red-${index})" stroke="#8C1118" stroke-width="${compact ? 0.7 : 0.9}"/>`);
        overlay.push(`<rect x="${booster.x + booster.width * 0.18}" y="${booster.y + 2}" width="${Math.max(0.8, booster.width * 0.13)}" height="${Math.max(0, booster.height - 4)}" rx="1" fill="#FFB3B8" opacity="0.5"/>`);
      }
      const labelLaneX = Math.min(cylX2 + (compact ? 20 : 36), infoBox.x - (compact ? 12 : 24));
      const labelClearance = compact ? 9 : (narrow ? 26 : 15);
      const sideLabelYs = measurementItems
        .filter((item) => item.y2 - item.y1 >= (compact ? 11 : 16))
        .map((item) => item.midY);
      const reserveSideLabelY = (desiredY) => {
        const minY = holeTop + (compact ? 9 : 14);
        const maxY = holeBottom - (compact ? 9 : 14);
        const step = compact ? 10 : 14;
        const offsets = [0, -step, step, -step * 2, step * 2, -step * 3, step * 3, -step * 4, step * 4];
        const candidates = [...new Set(offsets.map((offset) => clamp(desiredY + offset, minY, maxY)))];
        const clearanceFor = (candidate) => sideLabelYs.length
          ? Math.min(...sideLabelYs.map((usedY) => Math.abs(candidate - usedY)))
          : Infinity;
        const picked = candidates.find((candidate) => clearanceFor(candidate) >= labelClearance)
          ?? candidates.reduce((best, candidate) => clearanceFor(candidate) > clearanceFor(best) ? candidate : best, candidates[0]);
        sideLabelYs.push(picked);
        return picked;
      };
      const drawCable = (color, offsetX, label, labelYRatio = 0.5, endY = holeBottom - 4) => {
        const cableX = cx + offsetX;
        const cableStartY = collarY - (compact ? 5 : 7);
        overlay.push(`<line x1="${cableX}" y1="${cableStartY}" x2="${cableX}" y2="${endY}" stroke="${color}" stroke-width="${compact ? 1.5 : 2}" stroke-linecap="round"/>`);
        overlay.push(`<circle cx="${cableX}" cy="${cableStartY}" r="${compact ? 2.5 : 3.5}" fill="#FFFFFF" stroke="${color}" stroke-width="${compact ? 1.2 : 1.5}"/>`);
        if (!compact && label) {
          const labelY = reserveSideLabelY(holeTop + holeH * labelYRatio);
          overlay.push(`<line x1="${cableX}" y1="${labelY}" x2="${labelLaneX - 5}" y2="${labelY}" stroke="${color}" stroke-width="0.7"/>`);
          overlay.push(`<text x="${labelLaneX}" y="${labelY}" text-anchor="start" fill="${color}" font-family="Roboto Light, sans-serif" font-size="13" font-weight="300" dominant-baseline="middle">${escapeXml(label)}</text>`);
        }
      };
      if (cordelTrechos.length) {
        const cordelColor = '#27AE60';
        const cordelX = cx + (compact ? 2 : 4);
        const cordelW = compact ? 3 : 4.5;
        // Mesma escala da sequência do furo: o metro é contado a partir da boca.
        const cordelY = (meters) => Math.min(holeBottom - 4, holeTop + holeH * (clamp(meters, 0, total) / total));
        for (const trecho of cordelTrechos) {
          const y1 = cordelY(trecho.start);
          const y2 = cordelY(trecho.end);
          overlay.push(`<line x1="${cordelX}" y1="${y1}" x2="${cordelX}" y2="${y2}" stroke="${cordelColor}" stroke-width="${cordelW}" stroke-linecap="round"/>`);
          overlay.push(`<circle cx="${cordelX}" cy="${y1}" r="${compact ? 2 : 3}" fill="${cordelColor}"/>`);
          overlay.push(`<circle cx="${cordelX}" cy="${y2}" r="${compact ? 2 : 3}" fill="${cordelColor}"/>`);
        }
        if (!compact) {
          const first = cordelTrechos[0];
          const labelY = reserveSideLabelY(cordelY((first.start + first.end) / 2));
          const sideTag = `NP ${Math.round(profile.cordel_gramatura)}`;
          overlay.push(`<line x1="${cordelX}" y1="${labelY}" x2="${labelLaneX - 5}" y2="${labelY}" stroke="${cordelColor}" stroke-width="0.7"/>`);
          overlay.push(`<text x="${labelLaneX}" y="${labelY + 1}" text-anchor="start" fill="${cordelColor}" font-family="Roboto Light, sans-serif" font-size="13" font-weight="300" dominant-baseline="middle">${escapeXml(sideTag)}</text>`);
        }
      }
      // Iniciadores por deck: cada coluna ou cartucho marcado recebe cabo do colar até a sua base.
      let deckTop = holeTop;
      segmentData.forEach((seg) => {
        const segStart = deckTop;
        const segEnd = seg.type === 'subdrill' ? holeBottom : deckTop + holeH * (Math.max(seg.value, 0) / total);
        deckTop = segEnd;
        if (!(seg.type === 'column' || seg.type === 'cartridge') || seg.value <= 0) return;
        const deckEndY = segEnd - 4;
        const deckLabelRatio = ((segStart + segEnd) / 2 - holeTop) / holeH;
        if (seg.has_nonel) drawCable('#E67E22', compact ? -4 : -8, 'NonEl', deckLabelRatio, deckEndY);
        if (seg.has_electric) drawCable('#8E44AD', compact ? 4 : 8, copy.fieldLabels.initiatorElectricDeck, deckLabelRatio, deckEndY);
      });
      for (const item of measurementItems) {
        if (Math.abs(item.midY - item.sourceMidY) < 1.5) continue;
        const leader = '<line x1="' + (measureX + measureCap + 1) + '" y1="' + item.sourceMidY + '" x2="' + (measureLabelX - 3) + '" y2="' + item.midY + '" stroke="' + theme.muted + '" stroke-width="0.65" opacity="0.55"/>';
        overlay.push(leader);
      }
      return overlay.join('\n');
    })()}
    ${measurementMarkup}
    ${compact ? '' : `<text x="${left + 2}" y="${bottom - 4}" fill="${theme.muted}" font-family="Roboto Light, sans-serif" font-size="13" font-weight="300">${escapeXml(`${copy.svg.bench} ${formatDecimal(profile.altura_banco, 2, lang)} ${copy.svg.benchUnit}`)}</text>`}

    <text x="${infoBox.x + 8}" y="${infoBox.y + (compact ? 18 : 22)}" fill="${theme.title}" font-family="Roboto Light, sans-serif" font-size="${compact ? 13 : 16}" font-weight="300" letter-spacing="0.06em">${compact ? copy.svg.dataTitleCompact : copy.svg.dataTitle}</text>
    ${rowsMarkup}
  `;
}

const SHEET_MARGIN = 64;

function renderMeshPanel(theme, box) {
  const copy = getCopy();
  const { x, y, w, h } = box;
  const titleMarkup = `<text x="${x}" y="${y + 32}" fill="${theme.text}" font-family="Roboto Light, sans-serif" font-size="${fitFontSize(copy.svg.meshTitle, w, 22, `'Roboto Light', sans-serif`, 300, 16)}" font-weight="300">${escapeXml(copy.svg.meshTitle)}</text>
    <rect x="${x}" y="${y + 44}" width="${w}" height="1.5" fill="#D9DEE5"/>`;
  const bodyY = y + 62;

  if (state.mesh?.dataUrl) {
    const removeW = 150;
    return `${titleMarkup}
      <image href="${state.mesh.dataUrl}" x="${x}" y="${bodyY}" width="${w}" height="${h - 62}" preserveAspectRatio="xMidYMid meet"/>
      <g data-preview-only="1" data-action="clear-mesh" style="cursor:pointer">
        <rect x="${x + w - removeW - 8}" y="${bodyY + 8}" width="${removeW}" height="30" rx="8" fill="#FFFFFF" stroke="#CBD5E1"/>
        <text x="${x + w - removeW / 2 - 8}" y="${bodyY + 28}" text-anchor="middle" fill="${theme.text}" font-family="Roboto Light, sans-serif" font-size="13" font-weight="300">${escapeXml(copy.buttons.removeMesh)}</text>
      </g>`;
  }

  const bodyH = h - 62;
  const cx = x + w / 2;
  const cy = bodyY + bodyH / 2 - 30;
  return `${titleMarkup}
    <g data-action="attach-mesh" style="cursor:pointer">
    <rect x="${x}" y="${bodyY}" width="${w}" height="${bodyH}" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="6 6"/>
    <circle cx="${cx}" cy="${cy}" r="30" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
    <path d="M${cx} ${cy + 12} V${cy - 12} M${cx - 8} ${cy - 4} L${cx} ${cy - 12} L${cx + 8} ${cy - 4}" fill="none" stroke="#94A3B8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="${cx}" y="${cy + 64}" text-anchor="middle" fill="${theme.text}" font-family="Roboto Light, sans-serif" font-size="16" font-weight="300">${escapeXml(copy.svg.meshPrompt)}</text>
    <text x="${cx}" y="${cy + 90}" text-anchor="middle" fill="${theme.muted}" font-family="Roboto Light, sans-serif" font-size="13">${escapeXml(copy.svg.meshNoAttachment)}</text>
    </g>`;
}

function renderHeader(theme, box) {
  const copy = getCopy();
  const { x, y, w } = box;
  const logoW = 200;
  const logoH = 60;
  const logoX = x + w - SHEET_MARGIN - logoW;
  const logoY = y + 40;
  const logoUrl = state.logo?.dataUrl || logoDataUrl;
  const logoMarkup = logoUrl
    ? `<image href="${logoUrl}" x="${logoX}" y="${logoY}" width="${logoW}" height="${logoH}" preserveAspectRatio="xMaxYMid meet"/>`
    : `<text x="${logoX}" y="${logoY + 40}" fill="${theme.accent_red}" font-family="Roboto Light, sans-serif" font-size="26" font-weight="300">ENAEX</text>`;
  const availableW = w - SHEET_MARGIN * 2 - logoW - 48;
  const titleSize = fitFontSize(copy.svg.headerTitle, availableW, 46, `'Roboto Light', sans-serif`, 300, 28);
  const polygonSize = fitFontSize(state.polygonName, availableW, 24, `'Roboto Light', sans-serif`, 300, 16);
  const profileType = String(state.profileType || copy.defaults.profileType).toUpperCase();

  return `
    <text x="${x + SHEET_MARGIN}" y="${y + 88}" fill="${theme.accent_red}" font-family="Roboto Light, sans-serif" font-size="${titleSize}" font-weight="300">${escapeXml(copy.svg.headerTitle)}</text>
    <text x="${x + SHEET_MARGIN}" y="${y + 126}" fill="#4B5563" font-family="Roboto Light, sans-serif" font-size="${polygonSize}" font-weight="300">${escapeXml(state.polygonName)}</text>
    ${logoMarkup}
    <text x="${x + w - SHEET_MARGIN}" y="${y + 132}" text-anchor="end" fill="${theme.muted}" font-family="Roboto Light, sans-serif" font-size="15" font-weight="300" letter-spacing="0.06em">${escapeXml(profileType)}</text>
  `;
}

function renderFooter(theme, box, showLegend) {
  const copy = getCopy();
  const { x, y, w } = box;
  const legend = [
    [copy.svg.footerLegend.production, theme.accent_blue],
    [copy.svg.footerLegend.cushioning, theme.accent_orange],
    [copy.svg.footerLegend.contour, theme.accent_red],
  ];

  let posX = x + SHEET_MARGIN;
  const legendMarkup = showLegend ? legend.map(([label, color]) => {
    const markup = `<rect x="${posX}" y="${y + 20}" width="12" height="12" rx="3" fill="${color}"/><text x="${posX + 18}" y="${y + 31}" fill="${theme.muted}" font-family="Roboto Light, sans-serif" font-size="15" font-weight="300">${escapeXml(label)}</text>`;
    posX += measureTextWidth(label, 15, `'Roboto Light', sans-serif`, 300) + 50;
    return markup;
  }).join('') : '';

  return `
    <rect x="${x + SHEET_MARGIN}" y="${y}" width="${w - SHEET_MARGIN * 2}" height="2.5" fill="#374151"/>
    ${legendMarkup}
    <text x="${x + w - SHEET_MARGIN}" y="${y + 34}" text-anchor="end" fill="${theme.muted}" font-family="Roboto Light, sans-serif" font-size="15" font-weight="300" letter-spacing="0.08em">${escapeXml(copy.svg.confidential)}</text>
  `;
}

function renderObservationBlock(theme, x, y, w) {
  const copy = getCopy();
  const text = String(state.observation || '').trim();
  if (!text) return '';
  const lines = wrapText(text, w, 20, `'Roboto Light', sans-serif`, 300).slice(0, 3);
  return `
    <text x="${x}" y="${y}" fill="${theme.accent_red}" font-family="Roboto Light, sans-serif" font-size="15" font-weight="300" letter-spacing="0.08em">${escapeXml(copy.fieldLabels.observation.toUpperCase())}</text>
    ${textBlock(x, y + 30, lines, { size: 20, weight: 300, fill: theme.text, lineHeight: 1.3 })}`;
}

function renderLayout(currentConfig) {
  const copy = getCopy();
  const theme = getTheme(state.templateName);
  const [viewW, viewH] = currentConfig.site?.preview_size || DEFAULT_PREVIEW_SIZE;
  const headerH = 150;
  const mainTop = 200;
  const footerY = viewH - 66;
  const observationY = footerY - 104;
  const mainBottom = observationY - 30;
  const compact = state.profileCount >= 4;
  const meshW = state.profileCount >= 3 ? 360 : (state.profileCount > 1 ? 400 : 520);
  const panelGap = state.profileCount === 3 ? 32 : 48;
  const cardGap = state.profileCount === 3 ? 24 : 32;
  const profileStartX = SHEET_MARGIN + meshW + panelGap;
  const profileAreaW = viewW - SHEET_MARGIN - profileStartX;
  const mainH = mainBottom - mainTop;
  const cards = [{ type: 'mesh', x: SHEET_MARGIN, y: mainTop, w: meshW, h: mainH }];

  if (!compact) {
    const count = Math.max(state.profileCount, 1);
    const cardW = (profileAreaW - cardGap * (count - 1)) / count;
    for (let i = 0; i < state.profileCount; i += 1) {
      cards.push({ type: 'profile', x: profileStartX + i * (cardW + cardGap), y: mainTop, w: cardW, h: mainH, index: i });
    }
  } else {
    const cardW = (profileAreaW - cardGap) / 2;
    const cardH = (mainH - cardGap) / 2;
    for (let index = 0; index < state.profileCount; index += 1) {
      const row = Math.floor(index / 2);
      const col = index % 2;
      const cardX = profileStartX + col * (cardW + cardGap);
      cards.push({ type: 'profile', x: cardX, y: mainTop + row * (cardH + cardGap), w: cardW, h: cardH, index });
    }
  }

  const content = cards.map((card) => {
    if (card.type === 'mesh') return renderMeshPanel(theme, card);
    return renderProfileCard(state.profiles[card.index], theme, card, compact, card.index);
  }).join('');

  const header = renderHeader(theme, { x: 0, y: 0, w: viewW, h: headerH });
  const observation = renderObservationBlock(theme, SHEET_MARGIN, observationY, viewW - SHEET_MARGIN * 2);
  const footer = renderFooter(theme, { x: 0, y: footerY, w: viewW }, Boolean(state.mesh?.dataUrl));

  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewW} ${viewH}" role="img" aria-labelledby="svgTitle svgDesc">
      <title id="svgTitle">${copy.svg.title}</title>
      <desc id="svgDesc">${copy.svg.desc}</desc>
      <rect width="100%" height="100%" fill="${theme.bg}"/>
      ${header}
      ${content}
      ${observation}
      ${footer}
    </svg>`;
}

function renderGlobalSection(currentConfig) {
  const copy = getCopy();
  const logoName = state.logo?.name ? shortText(state.logo.name, 28) : copy.fileChips.logoDefault;
  const meshName = state.mesh?.name ? shortText(state.mesh.name, 28) : copy.fileChips.meshDefault;
  return `
    ${renderAttachmentRow({
      label: copy.fieldLabels.logo,
      buttonLabel: copy.buttons.uploadLogo,
      inputId: 'logoFile',
      role: 'logo-file',
      accept: 'image/png,image/jpeg,image/jpg,image/webp,image/svg+xml',
      chipId: 'logoChip',
      fileName: logoName,
    })}
    ${renderAttachmentRow({
      label: copy.fieldLabels.mesh,
      buttonLabel: copy.buttons.uploadMesh,
      inputId: 'meshFile',
      role: 'mesh-file',
      accept: 'image/png,image/jpeg,image/jpg,image/webp,image/svg+xml',
      chipId: 'meshChip',
      fileName: meshName,
    })}
    <div class="field">
      <label for="observation">${copy.fieldLabels.observation}</label>
      <textarea id="observation" data-path="observation" placeholder="${escapeXml(copy.fieldPlaceholders.observation)}">${escapeXml(state.observation)}</textarea>
    </div>
    `;
}

function renderLabelSection() {
  const copy = getCopy();
  return `
    <div class="form-grid form-grid--three">
      ${renderInput(copy.labels.stemming, 'labels.stemming', state.labels.stemming)}
      ${renderInput(copy.labels.blastbag, 'labels.blastbag', state.labels.blastbag)}
      ${renderInput(copy.labels.cartridge, 'labels.cartridge', state.labels.cartridge)}
      ${renderInput(copy.labels.airdeck, 'labels.airdeck', state.labels.airdeck)}
      ${renderInput(copy.labels.column, 'labels.column', state.labels.column)}
      ${renderInput(copy.labels.subdrill, 'labels.subdrill', state.labels.subdrill)}
    </div>`;
}

function renderProfilesSection() {
  const cards = state.profiles.slice(0, state.profileCount).map((profile, index) => renderProfileEditor(profile, index)).join('');
  return `<div class="profile-list">${cards}</div>`;
}

function renderInput(label, path, value, type = 'text', extra = {}) {
  const attrs = [];
  if (extra.step != null) attrs.push(`step="${extra.step}"`);
  if (extra.min != null) attrs.push(`min="${extra.min}"`);
  if (extra.max != null) attrs.push(`max="${extra.max}"`);
  if (extra.placeholder != null) attrs.push(`placeholder="${escapeXml(extra.placeholder)}"`);
  if (extra.disabled) attrs.push('disabled');
  return `
    <div class="field">
      <label>${escapeXml(label)}</label>
      <input data-path="${escapeXml(path)}" type="${type}" value="${escapeXml(value ?? '')}" ${attrs.join(' ')}>
    </div>`;
}

function renderDeckItems(title, addLabel, profileIndex, collection, heightLabel, positionLabel, items) {
  const rows = (items || []).map((item, itemIndex) => `
    <div class="deck-item">
      ${renderInput(`${heightLabel} ${itemIndex + 1}`, `profiles.${profileIndex}.${collection}.${itemIndex}.height`, item.height, 'number', { step: 0.05, min: 0 })}
      ${renderSelect(`${positionLabel} ${itemIndex + 1}`, `profiles.${profileIndex}.${collection}.${itemIndex}.position`, item.position, deckPositionOptions(), '')}
      <button class="ghost-button deck-item__remove" type="button" data-action="remove-deck-item" data-profile-index="${profileIndex}" data-collection="${collection}" data-item-index="${itemIndex}">Remover</button>
    </div>`).join('');
  return `
    <div class="deck-editor">
      <div class="deck-editor__head">
        <strong>${escapeXml(title)}</strong>
        <button class="ghost-button" type="button" data-action="add-deck-item" data-profile-index="${profileIndex}" data-collection="${collection}">${escapeXml(addLabel)}</button>
      </div>
      <div class="deck-editor__rows">${rows || `<span class="hint">Nenhum item configurado.</span>`}</div>
    </div>`;
}

function segmentTypeOptions() {
  const types = getCopy().segmentTypes;
  const compactLabels = {
    stemming: types.stemming || 'Tampão',
    column: types.column || 'Carga',
    cartridge: 'Cart.',
    blastbag: 'B. Ar',
    airdeck: types.airdeck || 'Deck',
  };
  return SEGMENT_TYPES.map((value) => ({ value, label: compactLabels[value] || types[value] || value }));
}

// Iniciador por deck: NE (não elétrico) e E (elétrico) são independentes e podem ser combinados.
function renderInitiatorToggle(profileIndex, itemIndex, flag, checked, kind, title) {
  return `<label class="initiator-toggle initiator-toggle--${kind}" title="${escapeXml(title)}"><input type="checkbox" data-path="profiles.${profileIndex}.segments.${itemIndex}.${flag}"${checked ? ' checked' : ''} aria-label="${escapeXml(title)}"><span>${kind === 'nonel' ? 'NE' : 'E'}</span></label>`;
}

function renderSegmentEditor(profile, index) {
  const copy = getCopy();
  const typeOpts = segmentTypeOptions();
  const rows = (profile.segments || []).map((item, itemIndex) => {
    const isHighlighted = selectedSegmentKey !== null && selectedSegmentKey === `${item.type}-${itemIndex}`;
    const showBooster = item.type === 'column' || item.type === 'cartridge';
    const showCartridgeCount = item.type === 'cartridge';
    const cartridgeCount = clampInteger(item.cartridge_count, CARTRIDGE_COUNT_MIN, CARTRIDGE_COUNT_MAX, CARTRIDGE_COUNT_MIN);
    return `
    <div class="segment-row${isHighlighted ? ' highlighted' : ''}" data-segment-row="${itemIndex}">
      <div class="field segment-row__type">
        <select data-path="profiles.${index}.segments.${itemIndex}.type">${typeOpts.map((opt) => `<option value="${escapeXml(opt.value)}"${opt.value === item.type ? ' selected' : ''}>${escapeXml(opt.label)}</option>`).join('')}</select>
      </div>
      <div class="field segment-row__height">
        <input data-path="profiles.${index}.segments.${itemIndex}.height" type="number" step="0.05" min="0" value="${escapeXml(String(item.height ?? ''))}">
      </div>
      ${showBooster ? `<div class="segment-row__booster"><label class="booster-toggle" title="Reforçador (Booster)"><input type="checkbox" data-path="profiles.${index}.segments.${itemIndex}.has_booster"${item.has_booster ? ' checked' : ''}><span class="booster-toggle__icon"></span></label></div>` : ''}
      ${showBooster ? `<div class="segment-row__initiators">${renderInitiatorToggle(index, itemIndex, 'has_nonel', item.has_nonel, 'nonel', copy.fieldLabels.initiatorNonelDeck)}${renderInitiatorToggle(index, itemIndex, 'has_electric', item.has_electric, 'electric', copy.fieldLabels.initiatorElectricDeck)}</div>` : ''}
      ${showCartridgeCount ? `<div class="segment-row__cartridges" title="${escapeXml(copy.fieldLabels.cartridgeCount)}"><select aria-label="${escapeXml(copy.fieldLabels.cartridgeCount)}" data-path="profiles.${index}.segments.${itemIndex}.cartridge_count">${Array.from({ length: CARTRIDGE_COUNT_MAX - CARTRIDGE_COUNT_MIN + 1 }, (_, offset) => CARTRIDGE_COUNT_MIN + offset).map((count) => `<option value="${count}"${count === cartridgeCount ? ' selected' : ''}>${count}x</option>`).join('')}</select></div>` : ''}
      <div class="segment-row__btns">
        <button class="segment-row__btn" type="button" data-action="move-segment-up" data-profile-index="${index}" data-item-index="${itemIndex}" title="Subir">&#9650;</button>
        <button class="segment-row__btn" type="button" data-action="move-segment-down" data-profile-index="${index}" data-item-index="${itemIndex}" title="Descer">&#9660;</button>
        <button class="segment-row__btn danger" type="button" data-action="remove-segment" data-profile-index="${index}" data-item-index="${itemIndex}" title="${escapeXml(copy.buttons.removeProfile)}">&#10005;</button>
      </div>
    </div>`;
  }).join('');
  return `
    <div class="segment-editor-card">
      <div class="segment-editor-card__head">
        <p class="segment-editor-card__title">${escapeXml(copy.fieldLabels.chargeSequence)}</p>
        <button class="ghost-button" type="button" data-action="add-segment" data-profile-index="${index}" style="min-height:28px;font-size:0.66rem;">+ ${escapeXml(copy.fieldLabels.addSegment)}</button>
      </div>
      <div class="segment-editor-card__body">
        ${rows}
      </div>
    </div>`;
}

// Cordel NP: cada trecho tem metro inicial e final, contados a partir da boca do furo.
function renderCordelEditor(profile, index) {
  const copy = getCopy();
  const rows = profile.cordel_trechos.map((trecho, itemIndex) => `
    <div class="cordel-row">
      <div class="field">
        <label>${escapeXml(copy.fieldLabels.cordelFrom)}</label>
        <input data-path="profiles.${index}.cordel_trechos.${itemIndex}.start" type="number" step="0.05" min="0" value="${Number.isFinite(trecho.start) ? trecho.start : ''}">
      </div>
      <div class="field">
        <label>${escapeXml(copy.fieldLabels.cordelTo)}</label>
        <input data-path="profiles.${index}.cordel_trechos.${itemIndex}.end" type="number" step="0.05" min="0" value="${Number.isFinite(trecho.end) ? trecho.end : ''}">
      </div>
      <button class="segment-row__btn danger" type="button" data-action="remove-cordel" data-profile-index="${index}" data-item-index="${itemIndex}" title="${escapeXml(copy.fieldLabels.cordelRemove)}">&#10005;</button>
    </div>`).join('');
  return `
    <div class="segment-editor-card">
      <div class="segment-editor-card__head">
        <p class="segment-editor-card__title">${escapeXml(copy.fieldLabels.cordel)}</p>
        <button class="ghost-button" type="button" data-action="add-cordel" data-profile-index="${index}" style="min-height:28px;font-size:0.66rem;">+ ${escapeXml(copy.fieldLabels.addCordel)}</button>
      </div>
      <div class="cordel-editor-card__body">
        ${renderInput(copy.fieldLabels.cordelGramatura, `profiles.${index}.cordel_gramatura`, profile.cordel_gramatura, 'number', { step: 1, min: 0 })}
        ${rows || `<span class="hint">${escapeXml(copy.fieldLabels.cordelEmpty)}</span>`}
      </div>
    </div>`;
}

function renderProfileEditor(profile, index) {
  const copy = getCopy();
  const letter = (() => {
    const parts = String(profile.name || '').trim().split(/\s+/);
    const last = parts[parts.length - 1];
    if (last && last.length === 1 && last === last.toUpperCase()) return last;
    return String(profile.name || '?').trim()[0]?.toUpperCase() || '?';
  })();
  const accent = profile.color || KIND_ACCENTS[profile.kind]?.accent || KIND_ACCENTS.personalizado.accent;
  const stem = sumSegmentsByType(profile.segments, 'stemming');
  const charge = sumSegmentsByType(profile.segments, 'column')
    + sumSegmentsByType(profile.segments, 'cartridge');
  const bb = sumSegmentsByType(profile.segments, 'blastbag');
  const ad = sumSegmentsByType(profile.segments, 'airdeck');

  return `
    <div class="segment-editor-area">
      <div class="profile-params" style="border-left: 3px solid ${accent};">
        <p class="profile-params__title">${escapeXml(shortText(profile.name || defaultProfileName(getActiveLanguage(), index), 24).toUpperCase())}</p>
        <div class="form-grid form-grid--two">
          ${renderInput(copy.fieldLabels.profileName, `profiles.${index}.name`, profile.name)}
          ${renderSelect(copy.fieldLabels.kind, `profiles.${index}.kind`, profile.kind, KIND_OPTIONS.map((key) => ({ value: key, label: kindLabel(key) })), '')}
          ${renderInput(copy.fieldLabels.profileColor, `profiles.${index}.color`, profile.color, 'color')}
          ${renderInput(copy.fieldLabels.diameter, `profiles.${index}.diametro_furo`, profile.diametro_furo, 'number', { step: 1, min: 0 })}
          ${renderInput(copy.fieldLabels.height, `profiles.${index}.altura_banco`, profile.altura_banco, 'number', { step: 0.05, min: 0 })}
          ${renderInput(copy.fieldLabels.subdrill, `profiles.${index}.subperfuracao`, profile.subperfuracao, 'number', { step: 0.05, min: 0 })}
          ${renderInput(copy.fieldLabels.inclination, `profiles.${index}.inclinacao`, profile.inclinacao, 'number', { step: 1, min: 0 })}
          ${renderInput(copy.fieldLabels.azimuth, `profiles.${index}.azimute`, profile.azimute, 'number', { step: 1, min: 0 })}
          ${renderInput(copy.fieldLabels.density, `profiles.${index}.densidade`, profile.densidade, 'number', { step: 0.01, min: 0 })}
          ${renderInput(copy.fieldLabels.boosterWeight, `profiles.${index}.booster_weight`, profile.booster_weight, 'number', { step: 10, min: 0 })}
        </div>
      </div>
      ${renderSegmentEditor(profile, index)}
      ${renderCordelEditor(profile, index)}
    </div>`;
}

function renderSelect(label, path, value, options, helpText = '') {
  return `
    <div class="field">
      <label>${escapeXml(label)}</label>
      <select data-path="${escapeXml(path)}">${options.map((option) => `<option value="${escapeXml(option.value)}"${option.value === value ? ' selected' : ''}>${escapeXml(option.label)}</option>`).join('')}</select>
      ${helpText ? `<span class="hint">${escapeXml(helpText)}</span>` : ''}
    </div>`;
}

function deckPositionOptions() {
  const positions = getCopy().deckPositions;
  return DECK_POSITIONS.map((value) => ({ value, label: positions[value] || value }));
}

function renderAutoCalcSummary(profile, lang) {
  const copy = getCopy(lang);
  const labels = copy.labels;
  const stem = sumSegmentsByType(profile.segments, 'stemming');
  const charge = sumSegmentsByType(profile.segments, 'column')
    + sumSegmentsByType(profile.segments, 'cartridge');
  const sub = Math.max(profile.subperfuracao, 0);
  const bb = sumSegmentsByType(profile.segments, 'blastbag');
  const ad = sumSegmentsByType(profile.segments, 'airdeck');
  const excessCm = benchExcessCm(profile);
  const limit = Number.isFinite(profile.altura_banco) ? benchLimitM(profile) : null;
  const progress = limit === null ? '' : benchProgressMarkup(sumSequenceHeights(profile.segments), limit, excessCm, copy, lang);
  return `
    ${progress}
    <div class="auto-calc-bar">
      <span class="auto-calc-chip" style="border-left: 3px solid var(--accent-blue);"><strong>H:</strong> ${formatDecimal(profile.altura_banco)}</span>
      <span class="auto-calc-chip" style="border-left: 3px solid var(--accent-blue);"><strong>C:</strong> ${formatDecimal(charge)}</span>
      <span class="auto-calc-chip" style="border-left: 3px solid #C8CDD5;"><strong>S:</strong> ${formatDecimal(stem)}</span>
      ${bb > 0 ? `<span class="auto-calc-chip" style="border-left: 3px solid #2F343B;"><strong>BB:</strong> ${formatDecimal(bb)}</span>` : ''}
      ${ad > 0 ? `<span class="auto-calc-chip" style="border-left: 3px solid var(--accent-orange);"><strong>AD:</strong> ${formatDecimal(ad)}</span>` : ''}
      ${sub > 0 ? `<span class="auto-calc-chip" style="border-left: 3px solid #4B5563;"><strong>Sub:</strong> ${formatDecimal(sub)}</span>` : ''}
    </div>`;
}

// Total da sequência do furo contra o limite (banco + subperfuração): mostra quanto falta ou quanto passou.
function benchProgressMarkup(sequence, limit, excessCm, copy, lang) {
  const tone = excessCm > 0 ? 'over' : (excessCm < 0 ? 'under' : 'full');
  const fill = limit > 0 ? Math.min((sequence / limit) * 100, 100) : (sequence > 0 ? 100 : 0);
  const amount = formatDecimal(Math.abs(excessCm) / 100, 2, lang);
  const status = tone === 'over'
    ? copy.validation.benchProgress.over(amount)
    : (tone === 'under' ? copy.validation.benchProgress.missing(amount) : copy.validation.benchProgress.full);
  return `
    <div class="bench-progress bench-progress--${tone}">
      <div class="bench-progress__head">
        <span class="bench-progress__label">${escapeXml(copy.fieldLabels.chargeSequence)}</span>
        <span class="bench-progress__total"><strong>${formatDecimal(sequence, 2, lang)}</strong> / ${formatDecimal(limit, 2, lang)} m</span>
      </div>
      <div class="bench-progress__track"><span class="bench-progress__fill" style="width: ${fill.toFixed(2)}%"></span></div>
      <p class="bench-progress__status">${escapeXml(status)}</p>
    </div>`;
}

function handleSVGClick(event) {
  const target = event.target;
  if (!(target instanceof SVGElement)) return;
  if (target.closest('[data-action="attach-mesh"]')) {
    document.getElementById('meshFile')?.click();
    return;
  }
  if (target.closest('[data-action="clear-mesh"]')) {
    state.mesh = { name: '', type: '', dataUrl: '' };
    syncMeshChip();
    scheduleUpdate();
    return;
  }
  const rect = target.closest('rect[data-segment-key]');
  if (!rect) return;
  const profileIdx = Number(rect.getAttribute('data-profile'));
  const segKey = rect.getAttribute('data-segment-key');
  const segType = rect.getAttribute('data-segment-type');
  if (!Number.isFinite(profileIdx) || !segKey) return;

  if (profileIdx !== selectedProfileIndex) {
    selectedProfileIndex = profileIdx;
    selectedSegmentKey = segKey;
    renderShell(config);
  } else {
    selectedSegmentKey = selectedSegmentKey === segKey ? null : segKey;
    renderForms();
  }
}

function renderForms() {
  const lang = getActiveLanguage();
  const profile = state.profiles[selectedProfileIndex] || state.profiles[0];

  if (dom.segmentEditorArea) {
    dom.segmentEditorArea.innerHTML = renderProfileEditor(profile, selectedProfileIndex);
  }
  if (dom.autoCalcSummary && profile) {
    dom.autoCalcSummary.innerHTML = renderAutoCalcSummary(profile, lang);
  }
  if (dom.globalFields) {
    dom.globalFields.innerHTML = renderGlobalSection(config);
  }
  if (dom.labelFields) {
    dom.labelFields.innerHTML = renderLabelSection();
  }
  if (dom.logoChip) syncLogoChip();
  if (dom.meshChip) syncMeshChip();
  if (dom.profileCountLabel) dom.profileCountLabel.textContent = profileCountText(state.profileCount, lang);
  syncTopbarInputs();
  renderProfileTabs();
}

function renderProfileTabs() {
  if (!dom.profileTabs) return;
  const letters = [];
  const suffixes = ['º', 'º', 'º', 'º'];
  for (let i = 0; i < state.profileCount; i++) {
    const p = state.profiles[i];
    const label = `${i + 1}${suffixes[i] || 'º'}`;
    const accent = p.color || KIND_ACCENTS[p.kind]?.accent || KIND_ACCENTS.personalizado.accent;
    const isActive = i === selectedProfileIndex;
    letters.push(`<button class="profile-tab${isActive ? ' active' : ''}" type="button" data-profile-tab="${i}" style="${isActive ? `--accent:${accent}` : ''}">${escapeXml(label)}</button>`);
  }
  dom.profileTabs.innerHTML = letters.join('');
}

function renderAttachmentRow({ label, buttonLabel, inputId, role, accept, chipId, fileName }) {
  return `
    <div class="image-upload-row">
      <div class="field">
        <label for="${escapeXml(inputId)}">${escapeXml(label)}</label>
        <button class="ghost-button upload-trigger" type="button" data-action="pick-file" data-target="${escapeXml(inputId)}">${escapeXml(buttonLabel)}</button>
        <input id="${escapeXml(inputId)}" class="upload-input" data-role="${escapeXml(role)}" type="file" accept="${escapeXml(accept)}">
      </div>
      <span class="file-chip" id="${escapeXml(chipId)}">${escapeXml(fileName)}</span>
    </div>`;
}

function syncTopbarInputs() {
  if (dom.polygonNameTop) {
    dom.polygonNameTop.value = state.polygonName || '';
  }
}

function syncLogoChip() {
  if (!dom.logoChip) return;
  dom.logoChip.textContent = state.logo?.name ? shortText(state.logo.name, 36) : getCopy().fileChips.logoDefault;
}

function syncMeshChip() {
  if (!dom.meshChip) return;
  dom.meshChip.textContent = state.mesh?.name ? shortText(state.mesh.name, 36) : getCopy().fileChips.meshDefault;
}

function adjustProfileCount(delta) {
  const next = clamp(state.profileCount + delta, config.validation.min_profiles, config.validation.max_profiles);
  if (next === state.profileCount) return;
  const defaultProfiles = config.defaults.profiles;
  const lang = getActiveLanguage();
  if (next > state.profileCount) {
    for (let i = state.profileCount; i < next; i += 1) {
      const fallback = state.profiles[state.profiles.length - 1] || defaultProfiles[defaultProfiles.length - 1];
      const cloneProfile = clone(fallback);
      cloneProfile.name = defaultProfileName(lang, i);
      cloneProfile.color = PROFILE_COLOR_PRESETS[i] || PROFILE_COLOR_PRESETS[0];
      if (!isNonEmptyString(cloneProfile.kind)) cloneProfile.kind = 'personalizado';
      state.profiles.push(cloneProfile);
    }
  } else {
    state.profiles = state.profiles.slice(0, next);
  }
  state.profileCount = next;
  renderForms();
  scheduleUpdate();
}

function resetState(currentConfig) {
  const defaults = createDefaultState(currentConfig, getActiveLanguage());
  state = defaults;
  clearStateStorage(currentConfig);
  seedSource = 'default';
  renderForms();
  scheduleUpdate(true);
}

function setNestedValue(path, rawValue, target) {
  const parts = path.split('.');
  let cursor = target;
  for (let i = 0; i < parts.length - 1; i += 1) {
    const key = parts[i];
    cursor = key.match(/^\d+$/) ? cursor[Number(key)] : cursor[key];
  }
  const last = parts[parts.length - 1];
  const isNumberField = target?.type === 'number' || ['diametro_furo', 'altura_banco', 'subperfuracao', 'stemming', 'blastbag', 'air_deck', 'height', 'cartridge_count', 'inclinacao', 'azimute', 'densidade', 'booster_weight', 'cordel_gap', 'cordel_gramatura'].some((field) => path.endsWith(field));
  const value = isNumberField ? (rawValue === '' ? Number.NaN : Number(rawValue)) : rawValue;

  if (parts.length === 1) {
    cursor[last] = value;
  } else {
    const parentPath = parts.slice(0, -1);
    let parent = state;
    for (const key of parentPath) {
      parent = key.match(/^\d+$/) ? parent[Number(key)] : parent[key];
    }
    parent[last] = value;
  }
}

function handleInputEvent(event) {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  if (target.matches('[data-path]')) {
    const path = target.getAttribute('data-path');
    if (!path) return;
    let requiresFormRender = false;

    const value = target instanceof HTMLInputElement && target.type === 'checkbox'
      ? target.checked
      : target.value;
    if (path.startsWith('profiles.')) {
      const [, index, field, itemIndex, itemField] = path.split('.');
      if (!state.profiles[Number(index)]) return;
      const currentProfile = state.profiles[Number(index)];
      if ((field === 'blastbags' || field === 'air_decks' || field === 'segments' || field === 'cordel_trechos') && currentProfile[field]?.[Number(itemIndex)]) {
        currentProfile[field][Number(itemIndex)][itemField] = target.type === 'number'
          ? (target.value === '' ? Number.NaN : Number(target.value))
          : value;
        if (field === 'segments' && itemField === 'cartridge_count') {
          currentProfile[field][Number(itemIndex)][itemField] = clampInteger(value, CARTRIDGE_COUNT_MIN, CARTRIDGE_COUNT_MAX, CARTRIDGE_COUNT_MIN);
        }
        if (field === 'segments' && itemField === 'type' && value === 'cartridge') {
          const seg = currentProfile.segments[Number(itemIndex)];
          if (seg && (seg.height === 1 || seg.height === 0)) seg.height = 0.6;
          if (seg) seg.cartridge_count = clampInteger(seg.cartridge_count, CARTRIDGE_COUNT_MIN, CARTRIDGE_COUNT_MAX, CARTRIDGE_COUNT_MIN);
        }
        requiresFormRender = field === 'segments' && itemField === 'type';
        currentProfile.stemming = sumSegmentsByType(currentProfile.segments, 'stemming');
        currentProfile.blastbag = sumSegmentsByType(currentProfile.segments, 'blastbag');
        currentProfile.air_deck = sumSegmentsByType(currentProfile.segments, 'airdeck');
      } else {
        currentProfile[field] = target.type === 'number'
          ? (target.value === '' ? Number.NaN : Number(target.value))
          : value;
      }
      // Trocar a categoria visual aplica a cor dela; depois o usuário ajusta a cor do perfil.
      if (field === 'kind') {
        currentProfile.color = KIND_ACCENTS[currentProfile.kind]?.accent || currentProfile.color;
        requiresFormRender = true;
      }
    } else if (path.startsWith('labels.')) {
      const [, key] = path.split('.');
      state.labels[key] = value;
    } else if (path === 'templateName') {
      state.templateName = resolveTemplateName(value, config) || createDefaultState(config, getActiveLanguage()).templateName;
    } else if (path === 'polygonName') {
      state.polygonName = value;
    } else if (path === 'observation') {
      state.observation = value;
    } else if (path === 'profileType') {
      state.profileType = value;
    }
    // A mudança de tipo altera os controles condicionais da linha (por
    // exemplo, o seletor 1x–6x do cartucho). Renderize imediatamente para que
    // o controle apareça sem precisar mover o segmento.
    if (requiresFormRender) renderForms();
    scheduleUpdate();
  }

  if (target.matches('[data-role="mesh-file"]')) {
    const file = target.files?.[0];
    if (!file) {
      state.mesh = { name: '', type: '', dataUrl: '' };
      syncMeshChip();
      scheduleUpdate();
      return;
    }
    blobToDataUrl(file).then((dataUrl) => {
      state.mesh = {
        name: file.name,
        type: file.type,
        dataUrl,
      };
      syncMeshChip();
      scheduleUpdate();
    }).finally(() => {
      target.value = '';
    });
  }

  if (target.matches('[data-role="logo-file"]')) {
    const file = target.files?.[0];
    if (!file) {
      state.logo = { name: '', type: '', dataUrl: '' };
      syncLogoChip();
      scheduleUpdate();
      return;
    }
    blobToDataUrl(file).then((dataUrl) => {
      state.logo = {
        name: file.name,
        type: file.type,
        dataUrl,
      };
      syncLogoChip();
      scheduleUpdate();
    }).finally(() => {
      target.value = '';
    });
  }
}

function handleClickEvent(event) {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const deckAction = target.getAttribute('data-action');
  if (deckAction === 'pick-file') {
    const inputId = target.getAttribute('data-target');
    if (inputId) {
      const input = document.getElementById(inputId);
      if (input instanceof HTMLInputElement) {
        if (typeof input.showPicker === 'function') input.showPicker();
        else input.click();
      }
    }
    return;
  }
  if (['add-segment', 'remove-segment', 'move-segment-up', 'move-segment-down'].includes(deckAction)) {
    const profileIndex = Number(target.getAttribute('data-profile-index'));
    const itemIndex = Number(target.getAttribute('data-item-index'));
    const profile = state.profiles[profileIndex];
    if (!profile) return;
    if (!Array.isArray(profile.segments)) profile.segments = [];
    if (deckAction === 'add-segment') {
      profile.segments.push({ type: 'column', height: 1 });
    } else if (deckAction === 'remove-segment') {
      profile.segments.splice(itemIndex, 1);
    } else if (deckAction === 'move-segment-up' && itemIndex > 0) {
      [profile.segments[itemIndex - 1], profile.segments[itemIndex]] = [profile.segments[itemIndex], profile.segments[itemIndex - 1]];
    } else if (deckAction === 'move-segment-down' && itemIndex < profile.segments.length - 1) {
      [profile.segments[itemIndex + 1], profile.segments[itemIndex]] = [profile.segments[itemIndex], profile.segments[itemIndex + 1]];
    }
    profile.stemming = sumSegmentsByType(profile.segments, 'stemming');
    profile.blastbag = sumSegmentsByType(profile.segments, 'blastbag');
    profile.air_deck = sumSegmentsByType(profile.segments, 'airdeck');
    renderForms();
    scheduleUpdate();
    return;
  }
  if (deckAction === 'add-deck-item' || deckAction === 'remove-deck-item') {
    const profileIndex = Number(target.getAttribute('data-profile-index'));
    const collection = target.getAttribute('data-collection');
    const profile = state.profiles[profileIndex];
    if (!profile || (collection !== 'blastbags' && collection !== 'air_decks')) return;
    if (!Array.isArray(profile[collection])) profile[collection] = [];
    if (deckAction === 'add-deck-item') {
      profile[collection].push({ height: 0.1, position: collection === 'blastbags' ? 'below_stemming' : 'mid_charge' });
    } else {
      profile[collection].splice(Number(target.getAttribute('data-item-index')), 1);
    }
    profile.blastbag = sumDeckItems(profile.blastbags);
    profile.air_deck = sumDeckItems(profile.air_decks);
    renderForms();
    scheduleUpdate();
    return;
  }
  if (deckAction === 'add-cordel' || deckAction === 'remove-cordel') {
    const profileIndex = Number(target.getAttribute('data-profile-index'));
    const profile = state.profiles[profileIndex];
    if (!profile) return;
    if (!Array.isArray(profile.cordel_trechos)) profile.cordel_trechos = [];
    if (deckAction === 'add-cordel') {
      profile.cordel_trechos.push({ start: 0, end: 0 });
    } else {
      profile.cordel_trechos.splice(Number(target.getAttribute('data-item-index')), 1);
    }
    renderForms();
    scheduleUpdate();
    return;
  }
  if (target.id === 'profilePlus') adjustProfileCount(1);
  if (target.id === 'profileMinus') adjustProfileCount(-1);
  if (target.id === 'resetButton') resetState(config);

  const downloadType = target.getAttribute('data-download');
  if (downloadType) {
    downloadArtifact(downloadType);
  }
}

function scheduleUpdate(force = false) {
  if (updateTimer) window.clearTimeout(updateTimer);
  updateTimer = window.setTimeout(() => {
    updatePreview(force).catch((error) => {
      const copy = getCopy();
      dom.validation.innerHTML = renderNotice('error', copy.validation.previewError(error.message || String(error)));
    });
  }, force ? 0 : 80);
}

// Campo numérico apagado vira NaN no estado, que não pode ser desenhado.
function hasNonFiniteNumbers(appState) {
  return appState.profiles.some((profile) => (
    Object.values(profile).some((value) => typeof value === 'number' && !Number.isFinite(value))
    || (profile.segments || []).some((item) => !Number.isFinite(item.height))
  ));
}

function withZeroForBlankNumbers(appState) {
  const copy = clone(appState);
  copy.profiles.forEach((profile) => {
    Object.keys(profile).forEach((key) => {
      if (typeof profile[key] === 'number' && !Number.isFinite(profile[key])) profile[key] = 0;
    });
    (profile.segments || []).forEach((item) => {
      if (!Number.isFinite(item.height)) item.height = 0;
    });
  });
  return copy;
}

// Desenha a lâmina do estado atual. Campo vazio aparece como 0 na prévia; a validação continua bloqueando a exportação.
function renderPreviewSvg() {
  if (!hasNonFiniteNumbers(state)) return renderLayout(config);
  const realState = state;
  state = withZeroForBlankNumbers(realState);
  try {
    return renderLayout(config);
  } finally {
    state = realState;
  }
}

async function updatePreview(force = false) {
  const issues = validateState(state, config);
  // Mantém o resumo H/C/S e o aviso de excesso em dia sem redesenhar os campos (preserva o foco).
  const summaryProfile = state.profiles[selectedProfileIndex] || state.profiles[0];
  if (dom.autoCalcSummary && summaryProfile) {
    dom.autoCalcSummary.innerHTML = renderAutoCalcSummary(summaryProfile, getActiveLanguage());
  }
  // Salva também com erro: a edição em andamento não se perde ao recarregar.
  // A validação continua bloqueando lâmina e exportação.
  if (saveTimer) window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => saveStateToStorage(config, state), force ? 0 : 300);

  // A prévia mostra sempre o estado atual. Só a exportação fica bloqueada enquanto houver erro,
  // porque lastValidSvg só é atualizado com dados válidos.
  const svg = renderPreviewSvg();
  if (!issues.length) {
    // Controles de preview (ex.: remover malha) ficam fora da exportação.
    lastValidSvg = svg.replace(/<g data-preview-only[\s\S]*?<\/g>/g, '');
    lastValidState = clone(state);
  }
  showPreviewSvg(svg);
  if (issues.length) {
    showValidation(issues);
  } else {
    showValidation([], true);
  }
}

function embedFont(svg) {
  if (!fontDataUrl) return svg;
  const style = `<style>@font-face{font-family:'Roboto Light';src:url(${fontDataUrl}) format('truetype');font-weight:300;}</style>`;
  return svg.replace(/<svg\b[^>]*>/, (tag) => tag + style);
}

async function downloadArtifact(type) {
  const issues = validateState(state, config);
  if (issues.length) {
    showValidation(issues);
    return;
  }

  const copy = getCopy();
  const baseName = getDownloadBaseName();
  const svg = embedFont(lastValidSvg || renderLayout(config));
  if (type === 'svg') {
    downloadBlob(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }), `${baseName}.svg`);
    return;
  }

  await document.fonts.ready;
  const [exportW, exportH] = config.site?.export_size || DEFAULT_EXPORT_SIZE;
  const canvas = await svgToCanvas(svg, exportW, exportH);

  if (type === 'png') {
    const blob = await canvasToBlob(canvas, 'image/png');
    downloadBlob(blob, `${baseName}.png`);
    return;
  }

  if (type === 'jpg') {
    const blob = await canvasToBlob(canvas, 'image/jpeg', config.export?.jpg_quality ? config.export.jpg_quality / 100 : 0.96);
    downloadBlob(blob, `${baseName}.jpg`);
    return;
  }

  if (type === 'pdf') {
    const jsPDFCtor = window.jspdf?.jsPDF || window.jsPDF;
    if (!jsPDFCtor) {
      showValidation([copy.validation.pdfUnavailable]);
      return;
    }
    const pdf = new jsPDFCtor({ orientation: 'landscape', unit: 'px', format: [exportW, exportH] });
    pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, exportW, exportH, undefined, 'FAST');
    pdf.save(`${baseName}.pdf`);
  }
}

function downloadBlob(blob, fileName) {
  if (!blob) return;
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function canvasToBlob(canvas, mimeType, quality) {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), mimeType, quality);
  });
}

async function svgToCanvas(svgString, width, height) {
  const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  try {
    const image = new Image();
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = reject;
      image.src = url;
    });
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas context unavailable');
    context.drawImage(image, 0, 0, width, height);
    return canvas;
  } finally {
    URL.revokeObjectURL(url);
  }
}

const PROJECT_FORMAT = 'openblast.profile-creator.project';
const PROJECT_VERSION = 1;

// Arquivo de projeto: mesmo conteúdo da memória do navegador, para continuar depois em qualquer máquina.
function saveProjectFile() {
  // Erro de altura não impede salvar: o arquivo guarda o trabalho para continuar depois.
  // Outros erros (campo vazio, valor inválido) ainda bloqueiam, porque o arquivo precisa ser importável.
  const blocking = validateState(state, config, { ignoreBenchExcess: true });
  if (blocking.length) {
    showValidation(blocking);
    return;
  }
  const payload = {
    format: PROJECT_FORMAT,
    version: PROJECT_VERSION,
    savedAt: new Date().toISOString(),
    request: serializeForStorage(state),
  };
  const slug = String(state.polygonName || '').trim().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');
  downloadBlob(
    new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' }),
    `${getDownloadBaseName()}-${slug || 'projeto'}.json`,
  );
  // Com erro de altura, o cartão de erro continua no painel em vez de ser trocado pela confirmação.
  if (!validateState(state, config).length) setStatusMessage(getCopy().validation.projectSaved);
}

async function importProjectFile(file) {
  let payload = null;
  try {
    payload = JSON.parse(await file.text());
  } catch {
    payload = null;
  }
  if (!payload || payload.format !== PROJECT_FORMAT || payload.version !== PROJECT_VERSION
    || !payload.request || typeof payload.request !== 'object') {
    showFileError(getCopy().validation.projectInvalid);
    return;
  }
  state = mergeLoadedState(config, payload);
  selectedProfileIndex = 0;
  selectedSegmentKey = null;
  saveLanguagePreference(config, state.language);
  // A lâmina anterior é de outro projeto: sem ela, a visualização mostra o projeto importado.
  lastValidSvg = '';
  renderStaticChrome();
  renderShell(config);
  scheduleUpdate(true);
}

// Zoom na própria lâmina. Só muda a exibição: o SVG do relatório (lastValidSvg) não é alterado.
// previewScale é a escala em relação ao tamanho real da lâmina (1 = 100%); null = visualização normal.
let previewScale = null;
let previewPanning = null;
let suppressPreviewClick = false;

function previewFitWidth(svg) {
  const canvas = dom.previewCanvas;
  const style = getComputedStyle(canvas);
  const padX = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
  const padY = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
  const { width, height } = svg.viewBox.baseVal;
  const availW = canvas.clientWidth - padX;
  const availH = canvas.clientHeight - padY;
  return Math.max(120, Math.min(availW, availH * (width / height)));
}

// Visualização normal = a lâmina cabe na área (escala menor que 100%). 100% = tamanho real.
// Sem zoom, a escala acompanha a área (tela cheia, redimensionamento).
function applyPreviewZoom() {
  const svg = dom.previewCanvas.querySelector('svg');
  if (!svg) {
    dom.zoomLevel.textContent = '';
    dom.zoomReset.disabled = true;
    return;
  }
  const native = svg.viewBox.baseVal.width;
  const normal = previewFitWidth(svg) / native;
  previewScale = clamp(previewScale ?? normal, normal, Math.max(normal, 1));
  svg.style.width = `${Math.round(previewScale * native)}px`;
  dom.zoomLevel.textContent = `${Math.round(previewScale * 100)}%`;
  const zoomed = previewScale > normal + 0.001;
  dom.zoomReset.disabled = !zoomed;
  dom.previewCanvas.classList.toggle('is-zoomed', zoomed);
}

// Muda o zoom mantendo fixo, na tela, o ponto da lâmina que está sob o cursor.
function setPreviewZoom(nextScale, clientX, clientY) {
  const canvas = dom.previewCanvas;
  const svg = canvas.querySelector('svg');
  if (!svg) return;
  const before = svg.getBoundingClientRect();
  const fx = (clientX - before.left) / before.width;
  const fy = (clientY - before.top) / before.height;
  previewScale = nextScale;
  applyPreviewZoom();
  const after = svg.getBoundingClientRect();
  canvas.scrollLeft += after.left + fx * after.width - clientX;
  canvas.scrollTop += after.top + fy * after.height - clientY;
}

function showPreviewSvg(markup) {
  dom.previewCanvas.innerHTML = markup;
  applyPreviewZoom();
}

function onPreviewWheel(event) {
  if (!dom.previewCanvas.querySelector('svg')) return;
  event.preventDefault();
  const deltaY = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
  // Cerca de 10% por giro de roda; gesto de pinça no trackpad usa o mesmo caminho.
  setPreviewZoom(previewScale * Math.exp(-deltaY * 0.001), event.clientX, event.clientY);
}

function onPreviewPointerDown(event) {
  if (event.button !== 0 || !dom.previewCanvas.querySelector('svg')) return;
  suppressPreviewClick = false;
  previewPanning = {
    x: event.clientX,
    y: event.clientY,
    left: dom.previewCanvas.scrollLeft,
    top: dom.previewCanvas.scrollTop,
    moved: false,
  };
}

function onPreviewPointerMove(event) {
  if (!previewPanning) return;
  const dx = event.clientX - previewPanning.x;
  const dy = event.clientY - previewPanning.y;
  if (!previewPanning.moved) {
    if (Math.hypot(dx, dy) < 4) return;
    previewPanning.moved = true;
    dom.previewCanvas.classList.add('is-panning');
  }
  dom.previewCanvas.scrollLeft = previewPanning.left - dx;
  dom.previewCanvas.scrollTop = previewPanning.top - dy;
}

function onPreviewPointerUp() {
  if (!previewPanning) return;
  // Arrastar não deve virar clique (que selecionaria um segmento).
  suppressPreviewClick = previewPanning.moved;
  previewPanning = null;
  dom.previewCanvas.classList.remove('is-panning');
}

function onPreviewClick(event) {
  if (suppressPreviewClick) {
    suppressPreviewClick = false;
    event.stopPropagation();
    return;
  }
  handleSVGClick(event);
}

function toggleFullscreen() {
  if (document.fullscreenElement) {
    document.exitFullscreen?.();
    return;
  }
  dom.canvasArea?.requestFullscreen?.();
}

function syncFullscreenButton() {
  if (!dom.fullscreenButton) return;
  const copy = getCopy();
  dom.fullscreenButton.textContent = document.fullscreenElement ? copy.buttons.exitFullscreen : copy.buttons.fullscreen;
}

function renderStaticChrome() {
  const lang = getActiveLanguage();
  const copy = getCopy(lang);
  document.documentElement.lang = lang;
  document.title = "Perfil de Carga | US Vale Verde";

  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute('content', copy.meta.description);

  const brandLockup = document.querySelector('.brand-lockup');
  if (brandLockup) brandLockup.setAttribute('aria-label', copy.brand.title);

  const brandTitle = document.querySelector('.brand-text strong');
  if (brandTitle) brandTitle.textContent = copy.brand.title;

  const profileMinus = document.getElementById('profileMinus');
  if (profileMinus) profileMinus.setAttribute('aria-label', copy.buttons.removeProfile);

  const profilePlus = document.getElementById('profilePlus');
  if (profilePlus) profilePlus.setAttribute('aria-label', copy.buttons.addProfile);

  const profileCountLabel = document.getElementById('profileCountLabel');
  if (profileCountLabel) profileCountLabel.textContent = profileCountText(state.profileCount, lang);

  const resetButton = document.getElementById('resetButton');
  if (resetButton) resetButton.textContent = copy.buttons.reset;

  const saveProjectButton = document.getElementById('saveProjectButton');
  if (saveProjectButton) saveProjectButton.textContent = copy.buttons.saveProject;

  const importProjectButton = document.getElementById('importProjectButton');
  if (importProjectButton) importProjectButton.textContent = copy.buttons.importProject;

  const zoomResetButton = document.getElementById('zoomReset');
  if (zoomResetButton) zoomResetButton.textContent = copy.buttons.zoomReset;

  syncFullscreenButton();

  const languageSelect = document.getElementById('languageSelect');
  if (languageSelect) {
    const languages = getSupportedLanguages(config);
    languageSelect.setAttribute('aria-label', copy.controls.language);
    languageSelect.innerHTML = languages.map((code) => `<option value="${escapeXml(code)}"${code === lang ? ' selected' : ''}>${escapeXml(languageDisplayName(code, lang))}</option>`).join('');
    languageSelect.value = lang;
  }

  const toggleBtn = document.getElementById('toggleGlobalSection');
  if (toggleBtn) {
    const firstSpan = toggleBtn.querySelector('span:first-child');
    if (firstSpan) firstSpan.textContent = `${copy.sections.config.title} & ${copy.sections.labels.title}`;
  }
}

function setLanguage(nextLanguage) {
  const normalized = normalizeLanguage(nextLanguage);
  const current = getActiveLanguage();
  if (normalized !== current) {
    translateStateDefaults(current, normalized);
    state.language = normalized;
    saveLanguagePreference(config, normalized);
  }
  renderStaticChrome();
  renderShell(config);
  scheduleUpdate(true);
}

function renderShell(currentConfig) {
  if (dom.globalSettingsArea) {
    dom.globalSettingsArea.innerHTML = `
      <div id="globalFields"></div>
      <div id="labelFields"></div>`;
    dom.labelFields = document.getElementById('labelFields');
    dom.globalFields = document.getElementById('globalFields');
  }
  renderForms();
}

function updatePreviewStatus(text) {
  if (dom.memoryStatus) dom.memoryStatus.textContent = text;
}

async function init() {
  if (document.fonts?.ready) {
    await Promise.race([
      document.fonts.ready.catch(() => undefined),
      new Promise((resolve) => window.setTimeout(resolve, 1200)),
    ]);
  }
  config = await loadJson('./config.json', FALLBACK_CONFIG);
  const seed = await loadJson('./state/user_preferences.json', null);
  const stored = readStateFromStorage(config);
  const base = stored || seed || null;
  state = mergeLoadedState(config, base);
  const preferredLanguage = readLanguagePreference(config);
  const nextLanguage = normalizeLanguage(preferredLanguage || state.language || config.app.default_language || DEFAULT_LANGUAGE);
  if (state.language !== nextLanguage) {
    translateStateDefaults(state.language, nextLanguage);
    state.language = nextLanguage;
  }
  saveLanguagePreference(config, state.language);
  seedSource = stored ? 'browser' : (seed ? 'project' : 'default');

  dom.sidebar = document.getElementById('sidebar');
  dom.profileTabs = document.getElementById('profileTabs');
  dom.sidebarBody = document.getElementById('sidebarBody');
  dom.segmentEditorArea = document.getElementById('segmentEditorArea');
  dom.autoCalcSummary = document.getElementById('autoCalcSummary');
  dom.globalSettingsArea = document.getElementById('globalSettingsArea');
  dom.globalFields = null;
  dom.labelFields = null;
  dom.previewCanvas = document.getElementById('previewCanvas');
  dom.validation = document.getElementById('validation');
  dom.memoryStatus = null;
  dom.profileCountLabel = document.getElementById('profileCountLabel');
  dom.projectSeed = null;
  dom.logoChip = null;
  dom.meshChip = null;
  dom.polygonNameTop = document.getElementById('polygonNameTop');
  dom.canvasArea = document.querySelector('.canvas-area');
  dom.zoomLevel = document.getElementById('zoomLevel');
  dom.zoomReset = document.getElementById('zoomReset');
  dom.fullscreenButton = document.getElementById('fullscreenButton');
  dom.projectFile = document.getElementById('projectFile');
  dom.downloadButtons = Array.from(document.querySelectorAll('[data-download]'));

  renderStaticChrome();
  renderShell(config);
  logoDataUrl = await loadLogo(config.paths.logo_path || FALLBACK_CONFIG.paths.logo_path);
  fontDataUrl = await loadLogo('./assets/Roboto-Light.ttf');
  if (fontDataUrl.startsWith('data:image')) fontDataUrl = '';
  // A medição de texto da lâmina depende da fonte já carregada.
  await document.fonts.load("300 16px 'Roboto Light'").catch(() => {});

  dom.polygonNameTop?.addEventListener('input', (event) => {
    state.polygonName = event.target.value;
    scheduleUpdate();
  });

  document.getElementById('sidebarBody')?.addEventListener('input', handleInputEvent);
  document.getElementById('sidebarBody')?.addEventListener('change', handleInputEvent);
  document.addEventListener('click', handleClickEvent);

  const toggleGlobalBtn = document.getElementById('toggleGlobalSection');
  toggleGlobalBtn?.addEventListener('click', () => {
    const area = dom.globalSettingsArea;
    if (!area) return;
    const expanded = toggleGlobalBtn.getAttribute('aria-expanded') === 'true';
    toggleGlobalBtn.setAttribute('aria-expanded', String(!expanded));
    area.hidden = expanded;
    if (!expanded && !area.dataset.rendered) {
      area.dataset.rendered = '1';
      renderShell(config);
    }
  });

  dom.profileTabs?.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const idx = target.getAttribute('data-profile-tab');
    if (idx === null) return;
    selectedProfileIndex = Number(idx);
    selectedSegmentKey = null;
    renderForms();
    scheduleUpdate();
  });

  dom.previewCanvas?.addEventListener('click', onPreviewClick);

  document.getElementById('languageSelect')?.addEventListener('change', (event) => {
    if (event.target instanceof HTMLSelectElement) setLanguage(event.target.value);
  });

  document.getElementById('saveProjectButton')?.addEventListener('click', saveProjectFile);
  document.getElementById('importProjectButton')?.addEventListener('click', () => dom.projectFile?.click());
  dom.projectFile?.addEventListener('change', (event) => {
    const input = event.target;
    const file = input.files?.[0];
    input.value = '';
    if (file) importProjectFile(file);
  });

  dom.zoomReset?.addEventListener('click', () => {
    previewScale = null;
    dom.previewCanvas.scrollLeft = 0;
    dom.previewCanvas.scrollTop = 0;
    applyPreviewZoom();
  });
  dom.fullscreenButton?.addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', syncFullscreenButton);
  dom.previewCanvas.addEventListener('wheel', onPreviewWheel, { passive: false });
  dom.previewCanvas.addEventListener('pointerdown', onPreviewPointerDown);
  window.addEventListener('pointermove', onPreviewPointerMove);
  window.addEventListener('pointerup', onPreviewPointerUp);
  if ('ResizeObserver' in window) {
    // Tela cheia e redimensionamento mudam a visualização normal; o zoom relativo é mantido.
    new ResizeObserver(() => requestAnimationFrame(applyPreviewZoom)).observe(dom.previewCanvas);
  }

  await updatePreview(true);
}

document.addEventListener('DOMContentLoaded', init);
