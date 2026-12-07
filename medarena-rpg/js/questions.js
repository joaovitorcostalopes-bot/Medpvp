// ============================================================================
// MEDARENA RPG - BANCO DE QUESTÕES DO MÓDULO (TUTORIAS, SEMINÁRIOS, CM E CC)
// Total inicial: 35 questões estilo Residência Médica (1 por tema do cronograma)
// ============================================================================

window.DEFAULT_QUESTIONS = [
  // ===================== TUTORIAS (9 TEMAS) =====================
  {
    id: "tut_01",
    category: "Tutorias",
    topic: "Doença Renal Crônica",
    area: "Nefrologia & Potássio",
    banca: "USP-SP",
    difficulty: "Média",
    stem: "Homem de 64 anos, diabético e hipertenso há 18 anos, comparece ao ambulatório com TFG estimada (CKD-EPI) persistente de 26 mL/min/1,73m² há 8 meses e relação albumina/creatinina urinária (RAC) de 420 mg/g. Exames atuais: Hb 9,4 g/dL (ferritina 65 ng/mL, índice de saturação de transferrina 14%), PTH intacto 195 pg/mL, fósforo 5,3 mg/dL, K+ 4,7 mEq/L, PA 138x84 mmHg em uso de anlodipino. Segundo o KDIGO para Doença Renal Crônica, qual é o estadiamento e a conduta prioritária?",
    options: [
      "Estágio G3bA2; iniciar eritropoetina humana recombinante imediatamente sem reposição prévia de ferro.",
      "Estágio G4A3; associar iECA ou BRA (associado a inibidor de SGLT2 se tolerado), repor ferro antes de considerar eritropoetina e restringir fósforo dietético.",
      "Estágio G5A3; encaminhar para início imediato de hemodiálise de urgência pelo nível de ureia e creatinina.",
      "Estágio G4A2; suspender bloqueio do SRAA obrigatoriamente quando a TFG cai abaixo de 30 mL/min/1,73m²."
    ],
    correct: 1,
    explanation: "TFG entre 15-29 mL/min = G4 e albuminúria > 300 mg/g = A3 (G4A3). Na anemia da DRC, o primeiro passo antes da eritropoetina é corrigir a ferropenia (alvo IST > 20% e ferritina > 100-200). iECA/BRA e iSGLT2 reduzem proteinúria e progressão renal."
  },
  {
    id: "tut_02",
    category: "Tutorias",
    topic: "ITU e Litíase Urinária",
    area: "Nefrologia & Potássio",
    banca: "UNIFESP",
    difficulty: "Média",
    stem: "Mulher de 31 anos chega ao pronto-socorro com dor lombar direita em cólica de forte intensidade irradiada para grande lábio ipsilateral há 14 horas, associada hoje a febre de 39,1°C, calafrios, taquicardia (FC 122 bpm) e PA 88x54 mmHg. Urina I com leucocitúria maciça e nitrito positivo. TC de abdome sem contraste revela cálculo de 8 mm impactado em ureter proximal direito com moderada uretero-hidronefrose a montante. Qual é a conduta IMEDIATA?",
    options: [
      "Terapia médica expulsiva com tansulosina oral, analgesia e ciprofloxacino ambulatorial por 7 dias.",
      "Litotripsia extracorpórea por ondas de choque (LECO) de emergência na vigência da infecção.",
      "Ressuscitação volêmica, coleta de culturas, antibioticoterapia venosa de amplo espectro e descompressão urgente da via urinária (cateter duplo J ou nefrostomia percutânea).",
      "Ureterolitotripsia rígida definitiva imediata sem drenagem prévia, mantendo apenas antitérmico."
    ],
    correct: 2,
    explanation: "Pielonefrite obstrutiva calculosa (sepse urinária + obstrução ureteral) é uma EMERGÊNCIA UROLÓGICA letal! Exige antibiótico EV imediato + desobstrução/drenagem urgente da via coletora (duplo J ou nefrostomia). A extração definitiva do cálculo/LECO é contraindicada na fase séptica aguda."
  },
  {
    id: "tut_03",
    category: "Tutorias",
    topic: "Síndrome de Guillain-Barré",
    area: "Neurologia",
    banca: "SUS-SP",
    difficulty: "Média",
    stem: "Mulher de 34 anos apresenta parestesias distais e fraqueza muscular simétrica ascendente iniciada em membros inferiores há 6 dias, atingindo membros superiores hoje, associada a arreflexia profunda global. Relata gastroenterite aguda há 2 semanas. O exame do líquor mostra 3 células/mm³, glicose normal e proteínas de 128 mg/dL. Sobre o diagnóstico e manejo desta condição, assinale a correta:",
    options: [
      "Trata-se de Síndrome de Guillain-Barré; apresenta dissociação proteino-citológica e deve ser tratada com Imunoglobulina Humana EV ou Plasmaférese, monitorizando função ventilatória.",
      "Trata-se de Síndrome de Guillain-Barré; a pulsoterapia isolada com metilprednisolona EV por 5 dias é o tratamento de primeira linha.",
      "Trata-se de Polimiosite aguda; confirmar com CPK e iniciar prednisona oral 1 mg/kg/dia.",
      "Trata-se de Botulismo; o padrão clássico é hiperreflexia patelar com sinal de Babinski bilateral."
    ],
    correct: 0,
    explanation: "Paralisia flácida arreflexa simétrica ascendente pós-infecciosa (Campylobacter jejuni é o gatilho clássico) + dissociação proteino-citológica no LCR = Síndrome de Guillain-Barré. Trata-se com IgIV ou plasmaférese (corticoides NÃO trazem benefício!), vigiando capacidade vital pelo risco de insuficiência respiratória."
  },
  {
    id: "tut_04",
    category: "Tutorias",
    topic: "Doença de Parkinson",
    area: "Neurologia",
    banca: "UNICAMP",
    difficulty: "Fácil",
    stem: "Homem de 67 anos procura atendimento por lentidão progressiva dos movimentos há 18 meses, dificuldade para abotoar camisas, micrografia e tremor na mão direita que piora quando está sentado assistindo televisão e melhora ao segurar um copo. Ao exame: hipomimia facial, tremor de repouso em 'contar moedas' à direita, hipertonia plástica em roda dentada e instabilidade postural leve. Qual é o sinal cardinal OBRIGATÓRIO para definir síndrome parkinsoniana e o tratamento farmacológico mais eficaz?",
    options: [
      "Tremor de intenção cerebelar; propranolol em altas doses.",
      "Bradicinesia (associada a tremor de repouso e/ou rigidez); reposição dopaminérgica com Levodopa + inibidor da dopa-descarboxilase periférica (carbidopa ou benserazida).",
      "Espasticidade em canivete com hiperreflexia; baclofeno oral.",
      "Demência precoce no primeiro mês; rivastigmina transdérmica isolada."
    ],
    correct: 1,
    explanation: "Pelos critérios do MDS/Queen Square Brain Bank, a BRADICINESIA é obrigatória para diagnosticar parkinsonismo, somada a rigidez plástica (roda dentada) e/ou tremor de repouso assimétrico. A Levodopa (+ benserazida/carbidopa) é a droga mais potente para controle motor."
  },
  {
    id: "tut_05",
    category: "Tutorias",
    topic: "Epilepsia",
    area: "Neurologia",
    banca: "ENARE",
    difficulty: "Média",
    stem: "Jovem de 22 anos é trazido à emergência em crise epiléptica tônico-clônica generalizada contínua há 12 minutos, sem recuperação da consciência. Após garantir vias aéreas, oxigênio suplementar, monitorização, acesso venoso e glicemia capilar (104 mg/dL), qual deve ser a conduta medicamentosa de PRIMEIRA e SEGUNDA linhas para o Estado de Mal Epiléptico?",
    options: [
      "1ª linha: Fenitoína EV em bolus rápido; 2ª linha: Propofol em infusão contínua.",
      "1ª linha: Benzodiazepínico parenteral (Diazepam EV ou Midazolam IM/EV); 2ª linha (se persistir): Fenitoína EV (20 mg/kg), Ácido Valproico EV ou Levetiracetam EV.",
      "1ª linha: Carbamazepina via sonda nasoenteral; 2ª linha: Fenobarbital intramuscular.",
      "1ª linha: Tiopental endovenoso imediato com intubação antes de qualquer benzodiazepínico."
    ],
    correct: 1,
    explanation: "Crise contínua ≥ 5 minutos define Estado de Mal Epiléptico operacional! A 1ª linha imediata é sempre um Benzodiazepínico (Diazepam EV, Lorazepam EV ou Midazolam IM). Se refratária, entra a 2ª linha com anticonvulsivante venoso de ataque: Fenitoína (em SF 0,9%, nunca em SG!), Valproato ou Levetiracetam."
  },
  {
    id: "tut_06",
    category: "Tutorias",
    topic: "Monoartrites Agudas e Gota",
    area: "Reumatologia",
    banca: "USP-SP",
    difficulty: "Média",
    stem: "Homem de 51 anos, hipertenso em uso de hidroclorotiazida, acorda de madrugada com dor excruciante, edema, calor e eritema intenso na 1ª articulação metatarsofalangeana direita (podagra). Nega febre. Ácido úrico sérico colhido na urgência: 6,2 mg/dL. Realizada artrocentese após descartar infecção. Qual achado na microscopia de luz polarizada confirma Gota e qual conduta sobre o alopurinol na crise aguda?",
    options: [
      "Cristais romboides com birrefringência fracamente positiva; iniciar alopurinol em dose máxima imediatamente.",
      "Cristais em forma de agulha com birrefringência fortemente NEGATIVA; tratar a crise (AINE, colchicina ou corticoide) e NÃO iniciar nem suspender alopurinol durante a crise aguda.",
      "Cristais em agulha com birrefringência positiva; suspender imediatamente o alopurinol caso o paciente já fizesse uso prévio.",
      "Ácido úrico sérico normal exclui completamente o diagnóstico de artrite gotosa aguda."
    ],
    correct: 1,
    explanation: "Urato monossódico (Gota) = cristais aciculares (agulha) com birrefringência FORTEMENTE NEGATIVA (pirofosfato de cálcio/pseudogota é romboide fracamente positiva). O ácido úrico sérico pode estar normal na crise! Regra de ouro do alopurinol: não se inicia nem se suspende durante a crise aguda (oscilações da uricemia prolongam o ataque)."
  },
  {
    id: "tut_07",
    category: "Tutorias",
    topic: "Poliartrites Crônicas e Artrite Reumatoide",
    area: "Reumatologia",
    banca: "UNIFESP",
    difficulty: "Média",
    stem: "Mulher de 42 anos queixa-se de dor e edema articular simétrico em punhos, metacarpofalangeanas (MCFs) e interfalangeanas proximais (IFPs) bilateralmente há 4 meses, poupando interfalangeanas distais, acompanhados de rigidez matinal de 90 minutos. VHS e PCR elevados, Fator Reumatoide e Anti-CCP fortemente positivos. Confirmada Artrite Reumatoide, qual é a droga modificadora do curso da doença (DMARD) sintética de PRIMEIRA ESCOLHA a ser iniciada imediatamente?",
    options: [
      "Prednisona 60 mg/dia em monoterapia contínua por tempo indeterminado.",
      "Metotrexato (associado à reposição de ácido fólico), podendo usar AINE ou corticoide em dose baixa apenas como ponte.",
      "Infliximabe (anti-TNF biológico) como primeira droga antes de qualquer DMARD sintético.",
      "Colchicina associada a penicilina benzatina a cada 21 dias."
    ],
    correct: 1,
    explanation: "Poliartrite crônica (> 6 semanas), aditiva, simétrica de pequenas articulações (punhos, MCFs, IFPs — poupando IFDs!) + rigidez matinal > 1h + Anti-CCP (mais específico) = Artrite Reumatoide. O Metotrexato (+ ácido fólico) é o DMARD de 1ª linha que impede erosão e deformidades."
  },
  {
    id: "tut_08",
    category: "Tutorias",
    topic: "Artrite Axial e Espondilite Anquilosante",
    area: "Reumatologia",
    banca: "UNICAMP",
    difficulty: "Média",
    stem: "Homem de 26 anos apresenta dor lombar insidiosa há 10 meses, pior pela madrugada e ao despertar, com rigidez matinal de 50 minutos que MELHORA com exercícios físicos e caminhada, mas NÃO melhora com o repouso. Relata episódio prévio de olho vermelho doloroso com fotofobia (uveíte anterior aguda). Teste de Schober reduzido, HLA-B27 positivo e RM de sacroilíacas mostra sacroileíte bilateral ativa. Qual o diagnóstico e a 1ª linha farmacológica?",
    options: [
      "Lombalgia mecânica por hérnia discal L4-L5; repouso absoluto no leito e opioides.",
      "Espondiloartrite Axial / Espondilite Anquilosante; fisioterapia/exercícios regulares + Anti-inflamatórios Não Esteroidais (AINEs) em dose plena (e imunobiológico anti-TNF ou anti-IL17 se falha).",
      "Artrite Reumatoide juvenil tardia; metotrexato oral é altamente eficaz para o esqueleto axial.",
      "Estenose de canal lombar degenerativa; laminectomia descompressiva imediata."
    ],
    correct: 1,
    explanation: "Lombalgia inflamatória em jovem (< 45 anos, > 3 meses, melhora com exercício, piora com repouso, despertar noturno) + sacroileíte + HLA-B27 + uveíte anterior = Espondilite Anquilosante! 1ª linha: AINEs contínuos + fisioterapia. Nota de prova: Metotrexato e sulfassalazina NÃO funcionam para doença puramente axial (se falhar AINE, vai direto para anti-TNF ou anti-IL17)."
  },
  {
    id: "tut_09",
    category: "Tutorias",
    topic: "Lúpus Eritematoso Sistêmico",
    area: "Reumatologia",
    banca: "ENARE",
    difficulty: "Difícil",
    stem: "Mulher de 24 anos apresenta rash malar fotossensível poupando sulco nasolabial, úlceras orais indolores, artrite não erosiva em mãos, derrame pleural, linfopenia (900/mm³), proteinúria de 2,4 g/24h com cilindros hemáticos e consumo de C3 e C4. FAN nuclear homogêneo 1:640. Quais autoanticorpos possuem, respectivamente, a MAIOR ESPECIFICIDADE para LES e a maior correlação com ATIVIDADE da nefrite lúpica, e qual medicamento TODO paciente com LES deve receber salvo contraindicação?",
    options: [
      "Anti-Ro (SSA) e Anti- centrômero; Azatioprina universal.",
      "Anti-Sm (mais específico) e Anti-DNA dupla hélice / nativo (nefrite e atividade de doença); Hidroxicloroquina para todos os pacientes.",
      "Anti-histona (mais específico do LES idiopático) e Anti-RNP; Ciclofosfamida para todos.",
      "c-ANCA e p-ANCA; Metotrexato universal."
    ],
    correct: 1,
    explanation: "No LES (critérios EULAR/ACR requerem FAN ≥ 1:80 como critério de entrada): Anti-Sm é o mais específico; Anti-dsDNA (dupla hélice) é específico e flutua com a atividade da Nefrite Lúpica (junto à queda de C3/C4). A Hidroxicloroquina é mandatória para TODOS os lúpicos (reduz flares, trombose e mortalidade)."
  },

  // ===================== SEMINÁRIOS (5 TEMAS) =====================
  {
    id: "sem_01",
    category: "Seminários",
    topic: "Câncer de Pele",
    area: "Dermato & Hemato",
    banca: "USP-SP",
    difficulty: "Média",
    stem: "Agricultor de 58 anos, fototipo II, apresenta há 8 meses lesão nodular perolada com telangiectasias arboriformes na asa nasal direita, que recentemente ulcerou no centro. Paralelamente, nota-se no dorso lesão melanocítica assimétrica, bordas irregulares, múltiplas cores (marrom, preto e azul-acinzentado) e 9 mm de diâmetro. Sobre o tipo mais frequente de câncer de pele (1ª lesão) e o fator prognóstico MAIS importante do melanoma localizado (2ª lesão), assinale a correta:",
    options: [
      "1ª: Carcinoma Espinocelular (CEC); 2ª: Diâmetro horizontal da lesão em milímetros.",
      "1ª: Carcinoma Basocelular (CBC); 2ª: Índice de Breslow (espessura vertical da invasão tumoral em milímetros na biópsia excisional).",
      "1ª: Ceratose actínica maligna; 2ª: Fototipo cutâneo de Fitzpatrick.",
      "1ª: Carcinoma Basocelular; 2ª: Realizar biópsia por shaving superficial raspando o topo da lesão pigmentada."
    ],
    correct: 1,
    explanation: "Pápula/nódulo perolado com telangiectasias que ulcera ('úlcera terebrante/rodent ulcer') em área fotoexposta = Carcinoma Basocelular (CBC, câncer mais comum). Lesão ABCDE suspeita de Melanoma exige biópsia EXCISIONAL com margem de 1-3 mm (nunca shaving, que prejudica medir a profundidade!), sendo a espessura de Breslow o principal determinante prognóstico e das margens de ampliação."
  },
  {
    id: "sem_02",
    category: "Seminários",
    topic: "Hemoterapia",
    area: "Dermato & Hemato",
    banca: "UNIFESP",
    difficulty: "Difícil",
    stem: "Paciente de 61 anos está recebendo transfusão de concentrado de hemácias. Após 15 minutos do início da bolsa, desenvolve febre (39°C), calafrios intensos, dor lombar, hipotensão (PA 80x46 mmHg), dispneia e urina escura avermelhada (hemoglobinúria). Qual é a principal hipótese diagnóstica e a PRIMEIRA conduta obrigatória à beira do leito?",
    options: [
      "Reação febril não hemolítica leve; administrar dipirona EV e reduzir o gotejamento da bolsa pela metade.",
      "Reação Transfusional Hemolítica Aguda (incompatibilidade ABO); INTERROMPER IMEDIATAMENTE a transfusão, manter acesso venoso pérvio com SF 0,9%, conferir identificação paciente/bolsa e notificar o banco de sangue.",
      "TRALI (lesão pulmonar aguda relacionada à transfusão); administrar furosemida EV em altas doses.",
      "TACO (sobrecarga circulatória); manter a transfusão e aplicar anti-histamínico endovenoso."
    ],
    correct: 1,
    explanation: "Em QUALQUER suspeita de reação transfusional aguda, o passo zero inegociável é PARAR IMEDIATAMENTE A TRANSFUSÃO e manter a veia aberta com novo equipo e SF 0,9%! Febre + dor lombar + hipotensão + hemoglobinúria nos primeiros minutos configuram Reação Hemolítica Aguda grave (geralmente erro administrativo de compatibilidade ABO)."
  },
  {
    id: "sem_03",
    category: "Seminários",
    topic: "Fibromialgia",
    area: "Reumatologia",
    banca: "UNICAMP",
    difficulty: "Fácil",
    stem: "Mulher de 39 anos refere dor musculoesquelética difusa acima e abaixo da cintura bilateralmente há mais de 1 ano, associada a sono não reparador, fadiga intensa pela manhã, dificuldade de concentração ('fibro fog') e cefaleia tensional. Exame físico sem sinovite articular, força muscular preservada; VHS 8 mm/h, PCR normal, TSH normal e FAN negativo. Qual é o diagnóstico e o pilar MAIS eficaz do tratamento?",
    options: [
      "Polimialgia Reumática; iniciar prednisona 20 mg/dia imediatamente.",
      "Fibromialgia; educação do paciente + exercício físico aeróbico regular, podendo associar moduladores centrais da dor (duloxetina, pregabalina ou amitriptilina), evitando corticoides e opioides.",
      "Lúpus soronegativo; iniciar hidroxicloroquina e solicitar repetição mensal de VHS, PCR e FAN.",
      "Fibromialgia; opioides potentes (morfina/oxicodona) associados a AINE contínuo são a primeira escolha."
    ],
    correct: 1,
    explanation: "Dor crônica generalizada (> 3 meses) + fadiga + sono não reparador + sintomas cognitivos com provas inflamatórias normais = Fibromialgia (diagnóstico eminentemente clínico de sensibilização central!). O pilar nº 1 é exercício físico aeróbico; farmacologicamente usam-se tricíclicos (amitriptilina), duais (duloxetina) ou gabapentinoides (pregabalina). Corticoides, AINEs e opioides NÃO são indicados!"
  },
  {
    id: "sem_04",
    category: "Seminários",
    topic: "Hiperpotassemia",
    area: "Nefrologia & Potássio",
    banca: "USP-SP",
    difficulty: "Média",
    stem: "Paciente renal crônico dialítico falta a duas sessões de hemodiálise e chega à emergência com fraqueza muscular generalizada. K+ sérico = 7,1 mEq/L. O ECG revela ondas T altas, simétricas e apiculadas ('em tenda'), achatamento da onda P e alargamento do complexo QRS (140 ms). Qual deve ser a PRIMEIRA medicação administrada IMEDIATAMENTE e qual é seu mecanismo?",
    options: [
      "Glicoinsulinoterapia EV; remove definitivamente o potássio corporal pela urina em 2 minutos.",
      "Gluconato de Cálcio 10% EV lento; estabiliza o potencial de membrana dos cardiomiócitos prevenindo fibrilação ventricular, SEM alterar o nível sérico de K+.",
      "Poliestirenossulfonato de cálcio (Sorcal) via oral; estabiliza a membrana cardíaca em 30 segundos.",
      "Furosemida EV isolada; bloqueia os canais de potássio no nó sinoatrial."
    ],
    correct: 1,
    explanation: "Hipercalemia (K+ > 5,5) com alterações eletrocardiográficas (evolução clássica: onda T apiculada em tenda -> achatamento/ausência de P e PR longo -> QRS alargado -> padrão sinusoidal/FV) exige PRIMEIRO Gluconato de Cálcio 10% EV para estabilizar a membrana miocárdica! Só depois (ou em paralelo) faz-se shift intracelular (insulina + glicose, beta-2 agonista, bicarbonato se acidose) e expoliação (furosemida/diálise)."
  },
  {
    id: "sem_05",
    category: "Seminários",
    topic: "Hipopotassemia",
    area: "Nefrologia & Potássio",
    banca: "ENARE",
    difficulty: "Média",
    stem: "Mulher de 48 anos com diarreia secretora intensa há 5 dias e uso crônico de furosemida apresenta câimbras, constipação (íleo paralítico) e tetraparesia flácida leve. Exames: K+ = 2,3 mEq/L, Mg2+ = 1,1 mg/dL (baixo). Quais são os achados eletrocardiográficos clássicos da Hipopotassemia e qual cuidado é fundamental para que a reposição de potássio seja eficaz e segura?",
    options: [
      "Onda T apiculada em tenda e intervalo QT curto; repor KCl 19,1% puro em bolus rápido na veia periférica.",
      "Achatamento/inversão da onda T, depressão do segmento ST e surgimento de onda U proeminente; diluir KCl em soro FISIOLÓGICO (sem glicose inicial) em infusão lenta controlada e corrigir concomitantemente a HIPOMAGNESEMIA.",
      "Supradesnivelamento difuso de ST; diluir KCl obrigatoriamente em soro glicosado 10% para facilitar entrada celular.",
      "Bloqueio de ramo esquerdo novo; a reposição de magnésio é proibida na hipocalemia."
    ],
    correct: 1,
    explanation: "Na Hipopotassemia (K+ < 3,5), o ECG mostra achatamento da onda T, infra de ST, surgimento da ONDA U proeminente e pseudo-alargamento do QU. Regras críticas do tratamento: 1) NUNCA fazer KCl em bolus EV (causa PCR em assistolia!); 2) Diluir em SF 0,9% (soro glicosado estimula insulina e piora a hipocalemia inicialmente!); 3) Corrigir Hipomagnesemia associada, senão a hipocalemia será refratária por perda tubular contínua de K+!"
  },

  // ===================== AULAS CM — CLÍNICA MÉDICA (10 TEMAS) =====================
  {
    id: "cm_01",
    category: "Aulas CM",
    topic: "Hanseníase",
    area: "Dermato & Hemato",
    banca: "ENARE",
    difficulty: "Média",
    stem: "Homem de 38 anos procura a UBS com 7 placas eritemato-hipocrômicas infiltradas distribuídas assimetricamente em tronco e membros, com perda da sensibilidade térmica, dolorosa e tátil no interior das lesões, além de espessamento doloroso dos nervos ulnar direito e fibular comum esquerdo. Baciloscopia do raspado intradérmico positiva (+2). Segundo o Ministério da Saúde, qual a classificação operacional e o esquema terapêutico (PQT-U)?",
    options: [
      "Paucibacilar (PB); Rifampicina + Dapsona por 6 meses.",
      "Multibacilar (MB — mais de 5 lesões cutâneas e/ou > 1 tronco nervoso acometido e/ou baciloscopia positiva); Poliquimioterapia Única (Rifampicina + Dapsona + Clofazimina) por 12 doses mensais supervisionadas.",
      "Hanseníase Indeterminada; Clofazimina em monoterapia por 3 meses.",
      "Tuberculoide pura; Isoniazida + Rifampicina + Pirazinamida + Etambutol por 6 meses."
    ],
    correct: 1,
    explanation: "Critérios de Hanseníase Multibacilar (MB): > 5 lesões de pele OU acometimento de ≥ 2 nervos (ou qualquer baciloscopia positiva!). Pelo protocolo PQT-U do Ministério da Saúde, usam-se as 3 drogas (Rifampicina + Dapsona + Clofazimina) por 12 cartelas mensais na forma MB (e as mesmas 3 drogas por 6 meses na PB)."
  },
  {
    id: "cm_02",
    category: "Aulas CM",
    topic: "Reações Hansênicas",
    area: "Dermato & Hemato",
    banca: "SUS-SP",
    difficulty: "Difícil",
    stem: "Paciente de 29 anos, no 5º mês de poliquimioterapia (PQT-U) para hanseníase virchowiana, surge abruptamente com múltiplos nódulos subcutâneos eritematosos, quentes e muito dolorosos em membros inferiores e superiores, acompanhados de febre alta, mal-estar, artralgia e orquite aguda. Qual é o tipo de reação hansênica, a conduta em relação à PQT e a droga de escolha (em paciente masculino/não gestante)?",
    options: [
      "Reação Tipo 1 (Reação Reversa); suspender imediatamente a PQT e iniciar antibiótico venoso.",
      "Reação Tipo 2 (Eritema Nodoso Hansênico — mediada por imunocomplexos); MANTER a PQT sem interrupção e iniciar Talidomida (associando corticoide sistêmico pela orquite/neurite se presente).",
      "Recidiva medicamentosa resistente; reiniciar PQT do zero com amicacina.",
      "Reação Tipo 2; a Talidomida é a droga de escolha inclusive em mulheres em idade fértil sem contracepção."
    ],
    correct: 1,
    explanation: "Nódulos eritematosos dolorosos + sintomas sistêmicos (febre, orquite, iridociclite, glomerulonefrite) em multibacilar/virchowiano = Reação Hansênica Tipo 2 (Eritema Nodoso Hansênico, hipersensibilidade tipo III). NUNCA se suspende a PQT nas reações! A droga de escolha para o ENH é a Talidomida (estritamente proibida na gestação/mulheres sem contracepção rigorosa por teratogenicidade/focomelia, usando-se Prednisona nesses casos e sempre que houver neurite, orquite ou irite!)."
  },
  {
    id: "cm_03",
    category: "Aulas CM",
    topic: "Dermatoses na Atenção Básica",
    area: "Dermato & Hemato",
    banca: "UNICAMP",
    difficulty: "Fácil",
    stem: "Mãe traz criança de 6 anos à UBS com prurido intenso predominantemente noturno há 3 semanas, observando-se pápulas escoriadas e pequenos túneis filiformes acinzentados nos espaços interdigitais das mãos, punhos, axilas e região periumbilical. O irmão de 9 anos e o pai apresentam prurido semelhante. Qual é o diagnóstico e a orientação terapêutica fundamental para evitar falha?",
    options: [
      "Dermatite atópica infectada; corticoide tópico potente apenas na criança sintomática.",
      "Escabiose (Sarcoptes scabiei); Permetrina loção 5% tópica do pescoço aos pés à noite (repetindo após 7 dias) ou Ivermectina oral conforme peso, tratando SIMULTANEAMENTE todos os contactantes domiciliares e higienizando roupas de cama/uso.",
      "Impetigo crostoso estreptocócico; cetoconazol creme por 14 dias.",
      "Tinea corporis; nistatina creme tópico apenas nas lesões abertas."
    ],
    correct: 1,
    explanation: "Prurido noturno + surto familiar + sulcos/túneis escabióticos em interdígitos, punhos, axilas e abdome = Escabiose! A maior causa de falha na Atenção Básica é não tratar TODOS os moradores do domicílio ao mesmo tempo e não repetir o escabicida em 7 dias (para matar ninfas eclodidas dos ovos)."
  },
  {
    id: "cm_04",
    category: "Aulas CM",
    topic: "Insuficiência Renal Aguda",
    area: "Nefrologia & Potássio",
    banca: "USP-SP",
    difficulty: "Média",
    stem: "Idoso de 72 anos com vômitos e diarreia intensa há 3 dias chega oligúrico (0,3 mL/kg/h nas últimas 8 horas). Exames: Creatinina subiu de 0,9 mg/dL (basal) para 2,6 mg/dL; Ureia 128 mg/dL; Na+ urinário = 11 mEq/L; Fração de Excreção de Sódio (FENa) = 0,4%; osmolaridade urinária = 620 mOsm/kg; sedimento urinário inocente (apenas raros cilindros hialinos). Qual a etiologia desta Lesão Renal Aguda (LRA)?",
    options: [
      "Necrose Tubular Aguda (NTA) isquêmica estabelecida, onde a FENa é tipicamente < 1% e o Na+ urinário < 20 mEq/L.",
      "LRA Pré-Renal por hipovolemia (túbulos íntegros ávidos por reabsorver sódio e água, gerando relação Ureia/Cr > 40, Na+ urinário < 20 mEq/L e FENa < 1%).",
      "LRA Pós-Renal por hiperplasia prostática, confirmada pela osmolaridade urinária elevada.",
      "Nefrite Intersticial Aguda alérgica, caracterizada por cilindros hialinos puros."
    ],
    correct: 1,
    explanation: "Quadro clássico de LRA Pré-Renal! Como o parênquima tubular está íntegro e há hipoperfusão, o rim retém avidamente sódio e água: Na+ urinário < 20 mEq/L, FENa < 1% (ou FEUreia < 35% se usar diurético), urina concentrada (> 500 mOsm/kg), relação Ureia/Creatinina > 40 e cilindros hialinos. Na NTA, o túbulo lesado perde essa capacidade (FENa > 2%, Na+u > 40, cilindros granulosos pigmentados)."
  },
  {
    id: "cm_05",
    category: "Aulas CM",
    topic: "Síndrome Nefrítica",
    area: "Nefrologia & Potássio",
    banca: "UNIFESP",
    difficulty: "Média",
    stem: "Menino de 7 anos apresenta edema periorbitário matinal, urina cor de 'coca-cola', oligúria e PA de 138x92 mmHg (> p95). Relata piodermite (impetigo) em pernas há 3 semanas. Urina I: hematúria dismórfica acentuada, cilindros hemáticos e proteinúria +/4+. Complemento sérico: C3 acentuadamente reduzido (22 mg/dL) e C4 normal. Qual o diagnóstico, tratamento inicial e quando indicar biópsia renal?",
    options: [
      "Glomerulonefrite Pós-Estreptocócica (GNPE); restrição hidrossalina + furosemida EV/VO para controle da congestão/HAS; biópsia reservada apenas para atipias (ex: queda de C3 persistente por > 8 semanas, anúria prolongada ou GNRP).",
      "Doença de Berger (Nefropatia por IgA); biópsia renal obrigatória na admissão e pulsoterapia com ciclofosfamida.",
      "GNPE; corticoide em dose imunossupressora (2 mg/kg/dia) é mandatório para acelerar a recuperação do C3.",
      "Doença por Lesão Mínima; iniciar prednisona empírica por 6 semanas."
    ],
    correct: 0,
    explanation: "Tríade nefrítica (hematúria dismórfica/cilindros hemáticos + HAS volume-dependente + edema/oligúria) 2-4 semanas após impetigo (ASLO/anti-DNAse B) com consumo transitório isolado de C3 = GNPE! Tratamento é suporte com restrição hidrossalina e diurético de alça (furosemida). NÃO se usa corticoide e NÃO se biopsia na apresentação típica (C3 deve normalizar em até 8 semanas!)."
  },
  {
    id: "cm_06",
    category: "Aulas CM",
    topic: "Síndrome Nefrótica",
    area: "Nefrologia & Potássio",
    banca: "USP-SP",
    difficulty: "Média",
    stem: "Homem de 46 anos apresenta anasarca progressiva e urina muito espumosa há 2 meses. Exames: proteinúria de 24 horas = 6,8 g, albumina sérica = 1,8 g/dL, colesterol total = 360 mg/dL, função renal e complemento normais. Evolui hoje com dor súbita em flanco esquerdo, hematúria macroscópica e piora aguda da função renal; Doppler revela trombose de veia renal esquerda. Qual é a definição laboratorial de proteinúria nefrótica em adultos, o mecanismo da hipercoagulabilidade e a glomerulopatia primária mais associada à trombose de veia renal?",
    options: [
      "Proteinúria > 1,5 g/24h; excesso de antitrombina III; Glomeruloesclerose Segmentar e Focal (GESF).",
      "Proteinúria ≥ 3,5 g/24h (ou > 50 mg/kg/dia na criança); perda urinária de Antitrombina III (e proteínas C/S) associada à hiperprodução hepática de fibrinogênio; Nefropatia Membranosa.",
      "Proteinúria ≥ 3,5 g/24h; plaquetopenia autoimune; Doença por Lesão Mínima.",
      "Proteinúria ≥ 5,0 g/24h; deficiência de fator VIII; Nefropatia por IgA."
    ],
    correct: 1,
    explanation: "Síndrome Nefrótica no adulto = Proteinúria ≥ 3,5 g/24h + Hipoalbuminemia (< 3,0-3,5) + Edema + Dislipidemia/lipidúria. O estado pró-trombótico clássico decorre da perda urinária de Antitrombina III + síntese hepática aumentada de fatores pró-coagulantes, sendo a Nefropatia Membranosa (anti-PLA2R+) a glomerulopatia mais associada à Trombose de Veia Renal!"
  },
  {
    id: "cm_07",
    category: "Aulas CM",
    topic: "Síndromes Demenciais",
    area: "Neurologia",
    banca: "UNICAMP",
    difficulty: "Média",
    stem: "Idosa de 74 anos é trazida pela filha por declínio insidioso e progressivo da memória episódica recente há 2 anos (repete as mesmas perguntas, esquece panelas no fogo e perdeu-se no bairro), passando a depender de ajuda para pagar contas e gerenciar medicações. Sem déficits focais motores, sem flutuação da vigília nem alucinações visuais precoces. TSH, vitamina B12, VDRL, HIV, função renal/hepática normais; RM de crânio mostra atrofia cortical com predomínio hipocampal/temporal mesial. Qual o diagnóstico e a classe terapêutica sintomática de 1ª linha?",
    options: [
      "Demência por Corpos de Lewy; haloperidol em gotas à noite.",
      "Demência da Doença de Alzheimer; Inibidores da Acetilcolinesterase (Donepezila, Rivastigmina ou Galantamina).",
      "Hidrocefalia de Pressão Normal (Síndrome de Hakim-Adams); derivação ventriculoperitoneal.",
      "Pseudodemência depressiva; biperideno anticolinérgico para estimular a memória."
    ],
    correct: 1,
    explanation: "Amnésia anterógrada/episódica recente insidiosa e progressiva com prejuízo funcional nas AIVDs e atrofia hipocampal (após excluir causas reversíveis: hipotireoidismo, def. B12, neurossífilis, HPN, hematoma subdural crônico) = Doença de Alzheimer (causa mais comum de demência). Trata-se com anticolinesterásicos (Donepezila, Rivastigmina, Galantamina), associando Memantina nas fases moderada a grave."
  },
  {
    id: "cm_08",
    category: "Aulas CM",
    topic: "Acidente Vascular Encefálico",
    area: "Neurologia",
    banca: "USP-SP",
    difficulty: "Média",
    stem: "Homem de 63 anos apresenta início súbito de hemiparesia direita desproporcionada de predomínio braquiofacial e afasia global há exatas 2 horas (NIHSS = 14). Na chegada: PA = 172x98 mmHg, glicemia = 118 mg/dL, plaquetas e INR normais, sem cirurgias ou sangramentos prévios. TC de crânio sem contraste NÃO mostra hemorragia nem hipodensidade extensa (> 1/3 da ACM). Qual a conduta imediata em relação à PA e à reperfusão?",
    options: [
      "Reduzir agressivamente a PA para 120x80 mmHg com nifedipino sublingual e aguardar 24h para iniciar AAS.",
      "PA já está < 185x110 mmHg (apta para trombólise!): iniciar Alteplase EV (rt-PA 0,9 mg/kg, máximo 90 mg) imediatamente (janela de até 4,5h) e avaliar angio-TC para trombectomia mecânica se houver oclusão de grande vaso (evitando AAS/heparina nas primeiras 24h pós-rtPA).",
      "Como a TC de crânio não mostrou área isquêmica escura bem delimitada, o diagnóstico de AVE isquêmico está descartado.",
      "Administrar AAS 300 mg + Clopidogrel 300 mg + Enoxaparina plena simultaneamente à infusão de Alteplase."
    ],
    correct: 1,
    explanation: "Na fase hiperaguda do AVEi, a TC sem contraste serve primordialmente para EXCLUIR hemorragia (ela costuma ser normal nas primeiras horas!). Janela do rt-PA (Alteplase) = até 4,5 horas, exigindo PA < 185x110 mmHg antes e < 180x105 após (em não candidatos à trombólise, só se reduz PA se ≥ 220x120!). É proibido dar antitrombóticos/anticoagulantes nas primeiras 24h pós-trombólise até repetir TC de controle!"
  },
  {
    id: "cm_09",
    category: "Aulas CM",
    topic: "Linfomas",
    area: "Dermato & Hemato",
    banca: "UNIFESP",
    difficulty: "Média",
    stem: "Jovem de 23 anos apresenta linfonodomegalia cervical supraclavicular indolor, de consistência fibroelástica, crescimento progressivo há 3 meses, associada a febre vespertina (> 38°C), sudorese noturna profusa que molha os lençóis e perda ponderal de 12% em 4 meses. Refere dor no linfonodo cervical logo após ingerir bebida alcoólica. RX de tórax revela alargamento mediastinal. A biópsia EXCISIONAL do linfonodo revela grandes células binucleadas em 'olhos de coruja' CD15+ e CD30+ em meio a rico infiltrado inflamatório reacional. Qual o diagnóstico?",
    options: [
      "Linfoma de Burkitt (célula B madura associada à translocação t(8;14) do gene MYC).",
      "Linfoma de Hodgkin Clássico (presença da célula de Reed-Sternberg CD15+/CD30+, disseminação por contiguidade, sintomas B e sinal de Hoster — dor induzida pelo álcool).",
      "Tuberculose ganglionar; iniciar esquema RIPE sem necessidade de estadiamento por PET-CT.",
      "Leucemia Linfoide Crônica (LLC); a biópsia ideal de linfonodo deve ser sempre por PAAF e nunca excisional."
    ],
    correct: 1,
    explanation: "Quadro clássico de Linfoma de Hodgkin: adulto jovem, adenopatia cervical/mediastinal indolor com disseminação contígua, Sintomas B (febre > 38°C, sudorese noturna, perda de peso > 10% em 6 meses — prurido e dor ao álcool são muito sugestivos, mas NÃO entram como sintomas B!), diagnosticado por biópsia EXCISIONAL evidenciando células de Reed-Sternberg (CD15+, CD30+)."
  },
  {
    id: "cm_10",
    category: "Aulas CM",
    topic: "Diagnóstico Laboratorial em Reumatologia",
    area: "Reumatologia",
    banca: "ENARE",
    difficulty: "Difícil",
    stem: "Assinale a alternativa que correlaciona CORRETAMENTE o autoanticorpo reumatológico com sua respectiva doença ou manifestação clínica específica:",
    options: [
      "FAN padrão nuclear pontilhado fino denso em indivíduo assintomático é patognomônico de Lúpus Eritematoso Sistêmico grave.",
      "Anti-centrômero associa-se à Esclerose Sistêmica forma cutânea LIMITADA (CREST/hipertensão pulmonar), enquanto Anti-Scl-70 (antitopoisomerase I) associa-se à forma cutânea DIFUSA e fibrose pulmonar intersticial.",
      "c-ANCA (anti-proteinase 3) é o marcador clássico da Síndrome de Sjögren primária.",
      "Fator Reumatoide positivo é altamente específico (99%), nunca ocorrendo em infecções crônicas como hepatite C, endocardite ou hanseníase."
    ],
    correct: 1,
    explanation: "Correlação clássica de residência! Na Esclerose Sistêmica: Anti-centrômero = forma Limitada (síndrome CREST, risco tardio de HAP); Anti-Scl-70 = forma Difusa (doença pulmonar intersticial fibrosante). Pegadinhas das outras: FAN pontilhado fino denso (anti-DFS70) é comum em pessoas SAUDÁVEIS; Sjögren = Anti-Ro (SSA) e Anti-La (SSB); c-ANCA/PR3 = Granulomatose com Poliangiite (Wegener); FR tem baixa especificidade (positivo em HCV, endocardite, Sjögren, idosos — o específico da AR é o Anti-CCP!)."
  },

  // ===================== AULAS CC — CLÍNICA CIRÚRGICA (11 TEMAS) =====================
  {
    id: "cc_01",
    category: "Aulas CC",
    topic: "Aterosclerose",
    area: "Clínica Cirúrgica",
    banca: "USP-SP",
    difficulty: "Fácil",
    stem: "Homem de 59 anos, tabagista (40 anos-maço), hipertenso e dislipidêmico, realiza ultrassom Doppler de carótidas após ataque isquêmico transitório (amaurose fugaz esquerda + hemiparesia direita transitória há 5 dias), identificando placa aterosclerótica ulcerada causando estenose de 78% na artéria carótida interna esquerda. Sobre a fisiopatologia da aterosclerose e a conduta cirúrgica neste paciente sintomático, é correto afirmar:",
    options: [
      "A estria gordurosa nasce da oxidação do HDL na camada adventícia; o tratamento é exclusivamente clínico mesmo em estenoses sintomáticas > 70%.",
      "A disfunção endotelial permite retenção e oxidação de LDL na íntima, fagocitose por macrófagos (células espumosas) e capa fibrosa instável; por ser estenose carotídea SINTOMÁTICA ≥ 70%, indica-se Endarterectomia de Carótida precoce (idealmente em até 14 dias) + estatina de alta potência e antiagregação.",
      "Estenose carotídea total (oclusão crônica de 100%) tem indicação absoluta de endarterectomia aberta de urgência.",
      "O tabagismo protege contra ruptura da capa fibrosa por aumentar a proliferação de colágeno."
    ],
    correct: 1,
    explanation: "Fisiopatologia da placa ateromatosa: agressão endotelial -> entrada e oxidação de LDL na camada ÍNTIMA -> quimiotaxia de monócitos/macrófagos -> células espumosas (foam cells) -> placa vulnerável. Na doença carotídea SINTOMÁTICA (AIT/AVE minor ipsilateral nos últimos 6 meses) com estenose de 70-99% (ou 50-69% em selecionados), indica-se Endarterectomia de Carótida precoce (oclusão de 100% NÃO se opera!)."
  },
  {
    id: "cc_02",
    category: "Aulas CC",
    topic: "Doenças Arteriais (DAOP / OAA)",
    area: "Clínica Cirúrgica",
    banca: "UNIFESP",
    difficulty: "Média",
    stem: "Mulher de 68 anos, portadora de fibrilação atrial sem anticoagulação regular, chega à emergência com dor lancinante de início SÚBITO em membro inferior direito há 3 horas. Ao exame: perna direita pálida, fria, pulsos poplíteo, tibial posterior e pedioso abolidos à direita (mas TODOS os pulsos presentes e amplos no membro contralateral esquerdo!), parestesia plantar leve e motricidade preservada, com sinal arterial venoso audível e arterial inaudível ao Doppler portátil (Rutherford IIa). Qual o diagnóstico e conduta?",
    options: [
      "Doença Arterial Obstrutiva Periférica crônica (trombose in situ); caminhada supervisionada e cilostazol.",
      "Oclusão Arterial Aguda de etiologia EMBÓLICA (início hiperagudo, fonte cardioembólica por FA e pulsos contralaterais normais); iniciar Heparina Não Fracionada EV imediata e revascularização urgente por Tromboembolectomia com cateter de Fogarty.",
      "Trombose Venosa Profunda (flegmasia alba dolens); elevar o membro a 60° e aplicar compressas de gelo.",
      "Membro inviável irreversível (Rutherford III); amputação transfemoral primária imediata."
    ],
    correct: 1,
    explanation: "Os 6 Ps de Pratt (Pain, Pallor, Pulselessness, Poikilothermia, Paresthesia, Paralysis) definem Oclusão Arterial Aguda (OAA)! FA + quadro súbito sem claudicação prévia + pulsos contralaterais normais = EMBOLIA arterial! Conduta imediata: aquecer/proteger o membro (sem elevar nem gelo!), Heparina EV plena para evitar propagação do trombo e Embolectomia cirúrgica com cateter balão de Fogarty (membro viável ameaçado Rutherford IIa/IIb)."
  },
  {
    id: "cc_03",
    category: "Aulas CC",
    topic: "Insuficiência Venosa Crônica",
    area: "Clínica Cirúrgica",
    banca: "UNICAMP",
    difficulty: "Fácil",
    stem: "Mulher de 57 anos procura o ambulatório vascular por sensação de peso vespertino nas pernas e ferida crônica há 5 meses na face medial do terço distal da perna esquerda (acima do maléolo medial), rasa, de bordas irregulares, fundo com tecido de granulação exsudativo, pouco dolorosa, cercada por dermatite ocre (hiperpigmentação acastanhada por hemossiderina) e lipodermatoesclerose. Pulsos pediosos e tibiais posteriores amplos (ITB = 1,05). Pela classificação CEAP, qual é a classe clínica e o principal pilar terapêutico?",
    options: [
      "CEAP C3; revascularização arterial femoropoplítea com veia safena.",
      "CEAP C6 (úlcera venosa ativa); terapia compressiva elástica ou inelástica (ex: Bota de Unna — após confirmar ITB normal!), curativos locais, elevação dos membros e tratamento da hipertensão venosa/refluxo.",
      "CEAP C5 (úlcera cicatrizada); a terapia compressiva é contraindicada quando o ITB é > 0,9.",
      "Úlcera isquêmica arterial típica; costuma localizar-se no maléolo medial e melhorar com membro pendente."
    ],
    correct: 1,
    explanation: "Localização clássica da Úlcera Venosa (IVC): região do MALÉOLO MEDIAL, rasa, exsudativa, cercada por dermatite ocre e lipodermatoesclerose, com pulsos arteriais presentes! Na classificação CEAP: C1 telangiectasias, C2 varizes, C3 edema, C4 alterações tróficas (dermatite ocre/lipodermatoesclerose), C5 úlcera cicatrizada, C6 ÚLCERA VENOSA ATIVA. Pilar nº 1: Terapia Compressiva (Bota de Unna/meias elásticas), desde que excluída DAOP grave (ITB ≥ 0,8-0,9)."
  },
  {
    id: "cc_04",
    category: "Aulas CC",
    topic: "Varizes de MMII",
    area: "Clínica Cirúrgica",
    banca: "SUS-SP",
    difficulty: "Média",
    stem: "Paciente de 45 anos com varizes tronculares volumosas e sintomáticas em membro inferior direito realiza Eco-Doppler venoso colorido para planejamento cirúrgico. Qual achado é INDISPENSÁVEL verificar no Eco-Doppler ANTES de indicar ablação térmica (endolaser/radiofrequência) ou safenectomia da veia safena magna, sob risco de agravar drasticamente o retorno venoso do membro?",
    options: [
      "Presença de refluxo na artéria femoral superficial.",
      "Pérviedade e competência do SISTEMA VENOSO PROFUNDO (veias femorais e poplítea), pois se as varizes superficiais forem colaterais vicariantes de uma obstrução venosa profunda crônica, sua retirada é contraindicada!",
      "Ausência completa de veias perfurantes na coxa.",
      "Diâmetro da veia safena parva menor que 1 mm no pé."
    ],
    correct: 1,
    explanation: "O sistema venoso profundo drena ~90% do sangue do membro inferior! Se o paciente teve TVP prévia com oclusão crônica do sistema profundo (varizes secundárias/pós-trombóticas que servem como via colateral de drenagem), retirar ou ablar a veia safena é CONTRAINDICADO, pois bloqueia o único retorno venoso restante!"
  },
  {
    id: "cc_05",
    category: "Aulas CC",
    topic: "Trombose Venosa Profunda (TVP)",
    area: "Clínica Cirúrgica",
    banca: "ENARE",
    difficulty: "Média",
    stem: "Homem de 54 anos, no 10º pós-operatório de artroplastia total de quadril sem profilaxia adequada, desenvolve edema assimétrico em toda a perna e panturrilha direita (diâmetro 4,5 cm maior que a esquerda), empastamento muscular e dor à palpação do trajeto venoso profundo. Sinais vitais estáveis, sem dispneia. Escore de Wells para TVP = 4 pontos (alta probabilidade). Qual é o exame de escolha para confirmar o diagnóstico e o tratamento imediato?",
    options: [
      "Solicitar apenas D-dímero; se vier positivo, iniciar apenas AAS 100 mg/dia.",
      "Ultrassonografia vascular com Doppler colorido (critério diagnóstico principal: INCOMPRESSIBILIDADE da veia profunda ao transdutor) e anticoagulação plena imediata (ex: Rivaroxabana/Apixabana ou Enoxaparina).",
      "Flebografia invasiva contrastada obrigatória em todos os casos e repouso absoluto proibido de deambular por 30 dias.",
      "Implante imediato de filtro de veia cava inferior como primeira opção no lugar da anticoagulação."
    ],
    correct: 1,
    explanation: "Em paciente com ALTA probabilidade clínica de TVP (Wells ≥ 2), o D-dímero NÃO serve para excluir — vai-se direto ao Eco-Doppler Venoso (sinal chave: não compressibilidade da veia femoral/poplítea sob pressão do transdutor!) e inicia-se Anticoagulação Plena (DOACs como rivaroxabana/apixabana ou HBPM + varfarina). Filtro de VCI só é indicado se houver contraindicação absoluta à anticoagulação (ex: sangramento ativo) ou falha comprovada desta!"
  },
  {
    id: "cc_06",
    category: "Aulas CC",
    topic: "Litíase Urinária (Cirúrgica)",
    area: "Clínica Cirúrgica",
    banca: "USP-SP",
    difficulty: "Difícil",
    stem: "Homem de 47 anos, afebril e sem infecção urinária, apresenta cólica nefrética recorrente refratária ao manejo conservador. A Tomografia Computadorizada helicoidal sem contraste evidencia cálculo único de 14 mm no ureter proximal esquerdo, com densidade de 1.350 Unidades Hounsfield (UH), e outro paciente na enfermaria apresenta cálculo coraliforme completo de 3,2 cm ocupando pelve e cálices renais direitos. Quais são, respectivamente, os tratamentos cirúrgicos padrão-ouro para cada um desses dois casos?",
    options: [
      "1º caso: LECO (litotripsia extracorpórea); 2º caso: alcalinização urinária isolada com citrato de potássio.",
      "1º caso: Ureterolitotripsia flexível/semirrígida a laser (pois cálculos > 10 mm e muito duros > 1.000 UH têm baixa taxa de sucesso na LECO); 2º caso: Nefrolitotripsia Percutânea (NLPC — padrão-ouro para cálculos renais > 2 cm / coraliformes).",
      "1º caso: Tansulosina oral por 60 dias; 2º caso: Ureteroscopia rígida.",
      "1º caso: Nefrectomia radical esquerda; 2º caso: LECO em sessão única."
    ],
    correct: 1,
    explanation: "Regras cirúrgicas da Urolitíase: 1) Exame padrão-ouro diagnóstico = TC de abdome SEM contraste; 2) Cálculos ureterais > 10 mm ou muito densos (> 1.000 UH) respondem mal à LECO -> indica-se Ureterolitotripsia endoscópica com Holmium Laser; 3) Cálculos renais > 2,0 cm ou Coraliformes (frequentemente estruvita/fosfato amoníaco magnesiano associados a Proteus produtor de urease) -> padrão-ouro é a Nefrolitotripsia Percutânea (NLPC)!"
  },
  {
    id: "cc_07",
    category: "Aulas CC",
    topic: "Hiperplasia Prostática Benigna",
    area: "Clínica Cirúrgica",
    banca: "UNIFESP",
    difficulty: "Média",
    stem: "Homem de 69 anos queixa-se de jato urinário fraco, hesitação, esforço miccional, sensação de esvaziamento incompleto e noctúria (4x/noite) há 2 anos (IPSS = 21). Toque retal: próstata fibroelástica, simétrica, sem nódulos, estimada em 65 gramas. PSA = 2,4 ng/mL, creatinina = 1,0 mg/dL, sem infecções ou hematúria. Sobre a zona anatômica de origem da HPB, a terapia medicamentosa combinada ideal e as indicações ABSOLUTAS de cirurgia (ex: RTU de próstata), assinale a correta:",
    options: [
      "Zona periférica; usar apenas finasterida para alívio imediato em 24 horas; cirurgia indicada em qualquer IPSS > 8.",
      "Zona de transição (periuretral); terapia combinada com Alfa-1-bloqueador (tansulosina/doxazosina — alívio rápido) + Inibidor da 5-alfa-redutase (finasterida/dutasterida — reduz volume em próstatas > 40g, atenção pois reduz o PSA pela metade!); cirurgia indicada se falha clínica ou complicações (retenção urinária refratária, ITU de repetição, cálculo vesical, hematúria macroscópica persistente ou insuficiência renal pós-renal).",
      "Zona central; anticolinérgico isolado em paciente com resíduo pós-miccional de 450 mL.",
      "Zona periférica; RTU de próstata protege 100% contra desenvolvimento futuro de câncer de próstata."
    ],
    correct: 1,
    explanation: "Resumo completo de HPB! Origem: Zona de TRANSIÇÃO (por isso dá LUTS precoces e a RTU resseca o adenoma mantendo a cápsula periférica — logo NÃO elimina risco de Ca de próstata!). Medicamentos: Alfa-bloqueador relaxa musculatura lisa (efeito rápido); Inibidor da 5-alfa-redutase (finasterida/dutasterida) bloqueia conversão de testosterona em DHT em próstatas > 35-40g (lembrar de multiplicar o PSA por 2 após 6 meses de uso!). Indicações absolutas de cirurgia: RAO refratária, IRA pós-renal/hidronefrose, cálculo vesical, ITU recorrente e hematúria refratária."
  },
  {
    id: "cc_08",
    category: "Aulas CC",
    topic: "Câncer de Próstata",
    area: "Clínica Cirúrgica",
    banca: "ENARE",
    difficulty: "Média",
    stem: "Homem de 61 anos, assintomático, realiza avaliação prostática após decisão compartilhada: PSA total = 6,8 ng/mL (relação PSA livre/total = 9%) e ao toque retal palpa-se nódulo endurecido pétreo de 1 cm no lobo direito. Mesmo que o PSA fosse normal (< 2,5 ng/mL), qual seria a conduta diante desse toque retal alterado, qual a zona prostática mais acometida pelo adenocarcinoma e o sítio mais comum de metástase à distância?",
    options: [
      "Apenas repetir PSA em 1 ano; zona de transição; metástases pulmonares cavitadas.",
      "Toque retal suspeito é indicação formal de Biópsia Prostática transretal/transperineal guiada por USG (precedida idealmente por RM multiparamétrica PI-RADS), independentemente do valor do PSA; acomete predominantemente a ZONA PERIFÉRICA e dá metástases ósseas OSTEOBLÁSTICAS na coluna lombossacra/bacia.",
      "Iniciar dutasterida empírica por 6 meses antes de biopsiar; zona periuretral; metástases cerebrais.",
      "Prostatectomia radical imediata sem necessidade de confirmação histológica por biópsia (escore de Gleason/ISUP)."
    ],
    correct: 1,
    explanation: "Adenocarcinoma de próstata nasce em 70-80% das vezes na ZONA PERIFÉRICA! Toque retal suspeito (nódulo pétreo/indurado) indica biópsia SEMPRE, mesmo com PSA normal! Relação PSA livre/total baixa (< 10-15%) na zona cinzenta (PSA 4-10) aumenta suspeita de malignidade (HPB aumenta a fração livre). Metástases clássicas: ósseas OSTEOBLÁSTICAS (escleróticas) no esqueleto axial."
  },
  {
    id: "cc_09",
    category: "Aulas CC",
    topic: "Câncer Gástrico",
    area: "Clínica Cirúrgica",
    banca: "USP-SP",
    difficulty: "Difícil",
    stem: "Homem de 62 anos apresenta epigastralgia, plenitude pós-prandial precoce e emagrecimento de 9 kg em 3 meses. Ao exame físico, palpa-se linfonodo endurecido na fossa supraclavicular esquerda e nódulo periumbilical endurecido. EDA revela lesão ulcerada infiltrativa de bordas elevadas irregulares (Borrmann III) em antro gástrico, cuja biópsia confirma adenocarcinoma tipo difuso de Lauren (células em anel de sinete). Como se denominam esses dois epônimos semiológicos, o que significam no estadiamento e qual a cirurgia curativa padrão para tumores ressecáveis não metastáticos do antro distal?",
    options: [
      "Nódulo de Troisier e Sinal de Murphy; doença localizada estágio I; gastrectomia em cunha sem linfadenectomia.",
      "Linfonodo de Virchow (supraclavicular esquerdo) e Nódulo da Irmã Maria José (periumbilical), que indicam doença METASTÁTICA avançada (M1 — somados à prateleira de Blumer no fundo de saco e tumor de Krukenberg ovariano); nos casos não metastáticos ressecáveis de antro distal, realiza-se Gastrectomia Subtotal com linfadenectomia a D2.",
      "Linfonodo de Rovsing e Nódulo de Cullen; ambos indicam perfuração gástrica benigna.",
      "No tipo Difuso de Lauren, a margem proximal de segurança exigida é menor (1 cm) do que no tipo Intestinal."
    ],
    correct: 1,
    explanation: "Clássicos absolutos de Câncer Gástrico em prova! Epônimos de metástase à distância (M1 — contraindica cirurgia curativa, cabendo terapia sistêmica/paliativa): Virchow (supraclavicular E), Irish (axilar E), Irmã Maria José (umbilical), Prateleira de Blumer (fundo de saco retouterino/retovesical) e Krukenberg (ovário). Quando ressecável (M0), o padrão curativo é Gastrectomia (Subtotal com margem de 5-8 cm se distal/intestinal, ou Total se proximal/corpo ou Difuso de Lauren!) + Linfadenectomia D2 (≥ 15-16 linfonodos)."
  },
  {
    id: "cc_10",
    category: "Aulas CC",
    topic: "Neoplasia de Cólon e Reto",
    area: "Clínica Cirúrgica",
    banca: "UNICAMP",
    difficulty: "Média",
    stem: "Compare dois cenários clássicos de adenocarcinoma colorretal: Paciente A (66 anos) apresenta astenia, palidez e anemia ferropriva microcítica hipocrômica inexplicada, sem alteração evidente do calibre das fezes; Paciente B (58 anos) apresenta hematoquezia, afilamento das fezes ('em fita'), tenesmo e quadro suboclusivo, com colonoscopia mostrando lesão vegetante a 6 cm da borda anal (reto médio/baixo), estadiada por RM de pelve como T3N1M0. Assinale a correlação correta:",
    options: [
      "Paciente A sugere tumor de sigmoide estenosante; Paciente B deve realizar amputação abdominoperineal direta sem terapia neoadjuvante e usar PSA para seguimento.",
      "Paciente A sugere neoplasia de CÓLON DIREITO/CECO (lúmen largo e fezes líquidas -> sangramento oculto crônico e anemia ferropriva!); Paciente B (adenocarcinoma de reto médio/baixo localmente avançado T3/T4 ou N+) tem indicação de Quimiorradioterapia NEOADJUVANTE antes da ressecção com excisão total do mesorreto, sendo o CEA utilizado para seguimento pós-tratamento (e não rastreamento!).",
      "O marcador tumoral CEA (antígeno carcinoembrionário) é o exame de escolha para rastreamento populacional do câncer colorretal a partir dos 45 anos.",
      "Toda colonoscopia de câncer retal dispensa avaliação do restante do cólon proximal."
    ],
    correct: 1,
    explanation: "Cólon DIREITO (ceco/ascendente) = anemia ferropriva oculta e massa palpável! Cólon ESQUERDO/RETO = alteração do hábito intestinal, fezes em fita, hematoquezia e obstrução ('sinal da maçã mordida'). No câncer de reto médio/baixo (extraperitoneal) T3-T4 ou N+, faz-se Quimiorradioterapia NEOADJUVANTE seguida de cirurgia com Excisão Total do Mesorreto (Heald). E lembre-se: CEA serve apenas para PROGNÓSTICO e SEGUIMENTO de recidiva, nunca para rastreamento ou diagnóstico!"
  },
  {
    id: "cc_11",
    category: "Aulas CC",
    topic: "Neoplasia de Esôfago",
    area: "Clínica Cirúrgica",
    banca: "USP-SP",
    difficulty: "Média",
    stem: "Dois pacientes apresentam disfagia rapidamente progressiva (inicialmente para sólidos e em 3 meses para pastosos/líquidos) associada a perda ponderal acentuada: o Paciente 1 é tabagista pesado, etilista de destilados e tem lesão úlcero-vegetante no terço MÉDIO do esôfago; o Paciente 2 é obeso, com DRGE de longa data e Esôfago de Barrett, com tumor no terço DISTAL/junção esofagogástrica. Quais são os tipos histológicos mais prováveis de cada paciente e por que o câncer de esôfago dissemina tão precocemente?",
    options: [
      "Paciente 1: Adenocarcinoma; Paciente 2: Carcinoma Epidermoide (CEC); presença de dupla camada serosa espessa.",
      "Paciente 1: Carcinoma Epidermoide / Escamoso (CEC — terço médio/superior, associado a tabaco, álcool, acalasia, bebidas muito quentes e estenose cáustica); Paciente 2: Adenocarcinoma (terço distal, associado a DRGE/metaplasia intestinal de Barrett e obesidade); disseminação precoce pela AUSÊNCIA de camada serosa no esôfago e rica rede linfática submucosa.",
      "Ambos são tumores estromais gastrointestinais (GIST) diagnosticados apenas por manometria esofágica.",
      "A esofagografia baritada substitui completamente a endoscopia digestiva alta com biópsias."
    ],
    correct: 1,
    explanation: "Diferenciação clássica de prova! CEC de esôfago (ainda o mais comum no Brasil) = terço médio/superior + tabagismo, etilismo, chá/chimarrão quente, acalasia, tilose, cáusticos. Adenocarcinoma = terço distal/JEG + DRGE crônica -> Esôfago de Barrett (metaplasia colunar intestinal com células caliciformes!) e obesidade. O esôfago NÃO possui camada serosa, facilitando invasão local precoce de estruturas mediastinais (traqueia/brônquios -> fístula!) e disseminação linfática."
  }
];

// Gerenciamento de questões customizadas no LocalStorage
const CUSTOM_Q_KEY = "medarena_custom_questions_v2";

window.getQuestionBank = function() {
  let custom = [];
  try {
    const raw = localStorage.getItem(CUSTOM_Q_KEY);
    if (raw) custom = JSON.parse(raw);
  } catch (e) {
    console.warn("Erro ao carregar questões customizadas:", e);
  }
  return [...window.DEFAULT_QUESTIONS, ...custom];
};

window.getCustomQuestions = function() {
  try {
    const raw = localStorage.getItem(CUSTOM_Q_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

window.addCustomQuestion = function(qObj) {
  const current = window.getCustomQuestions();
  const newQuestion = {
    id: "custom_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
    category: qObj.category || "Tutorias",
    topic: qObj.topic || "Tema Personalizado",
    area: qObj.area || "Nefrologia & Potássio",
    banca: qObj.banca || "Autoral",
    difficulty: qObj.difficulty || "Média",
    stem: qObj.stem,
    options: qObj.options,
    correct: Number(qObj.correct),
    explanation: qObj.explanation || "Questão cadastrada no grimório personalizado.",
    isCustom: true
  };
  current.unshift(newQuestion);
  localStorage.setItem(CUSTOM_Q_KEY, JSON.stringify(current));
  return newQuestion;
};

window.importQuestionsArray = function(arr) {
  if (!Array.isArray(arr)) throw new Error("O arquivo JSON deve conter uma lista (array) de questões.");
  const current = window.getCustomQuestions();
  let added = 0;
  arr.forEach((q, idx) => {
    if (q && q.stem && Array.isArray(q.options) && q.options.length === 4 && typeof q.correct === "number") {
      current.unshift({
        id: "imp_" + Date.now() + "_" + idx,
        category: q.category || "Tutorias",
        topic: q.topic || q.area || "Importada",
        area: q.area || "Nefrologia & Potássio",
        banca: q.banca || "Importada",
        difficulty: q.difficulty || "Média",
        stem: q.stem,
        options: q.options,
        correct: q.correct,
        explanation: q.explanation || "Questão importada via Grimório JSON.",
        isCustom: true
      });
      added++;
    }
  });
  localStorage.setItem(CUSTOM_Q_KEY, JSON.stringify(current));
  return added;
};

window.deleteCustomQuestion = function(id) {
  const current = window.getCustomQuestions().filter(q => q.id !== id);
  localStorage.setItem(CUSTOM_Q_KEY, JSON.stringify(current));
};
