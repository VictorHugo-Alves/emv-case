// GERADO por bundle.py — não editar à mão. Fontes em demo/*.js
(function () {
"use strict";
/* ===== demo/formas.js ===== */
// Formas das respostas da API, com todo rótulo real já trocado por fictício.
// Só ESTRUTURA (chaves e tipos). Nenhum valor real foi copiado para cá.
const FORMAS_CACHE = {
 "emv-2027": {
  "vendas": "int",
  "faturamento": "float",
  "faturamento_bruto": "int",
  "preco_bruto": "int",
  "preco_liquido": "float",
  "ticket_medio": "float",
  "ultima_venda": "str",
  "por_tipo": {
   "Outro": "int"
  },
  "por_instrucao": {
   "MV": "int",
   "SÊNIOR": "int",
   "Ex aluno ou não localizado": "int",
   "AVANÇADO": "int",
   "MESTRE - SÓCIO": "int",
   "MV - SÓCIO": "int",
   "—": "int"
  },
  "por_turma": {
   "T30": "int",
   "T16": "int",
   "Ex aluno ou não localizado": "int",
   "T19": "int",
   "T24": "int",
   "T20": "int",
   "T12": "int",
   "T14": "int",
   "T22": "int",
   "T29": "int",
   "T36": "int",
   "T28": "int",
   "T34": "int",
   "T17": "int",
   "T15": "int",
   "T11": "int",
   "T6": "int",
   "T39": "int",
   "T27": "int",
   "—": "int",
   "T18": "int"
  },
  "por_estado": {
   "SP": "int",
   "MG": "int",
   "DF": "int",
   "RJ": "int",
   "BA": "int",
   "MS": "int",
   "PR": "int",
   "MT": "int",
   "GO": "int",
   "PE": "int",
   "SE": "int",
   "CE": "int",
   "ES": "int"
  },
  "por_oferta": {
   "j0gsd19c": "int"
  },
  "por_dia": [
   {
    "date": "str",
    "count": "int",
    "fat": "float"
   }
  ],
  "upgrades": [],
  "compradores": [
   {
    "data": "str",
    "nome": "str",
    "email": "str",
    "telefone": "str",
    "cidade": "str",
    "estado": "str",
    "ingresso": "str",
    "ingresso_final": "str",
    "upgrade": "str",
    "instrucao": "str",
    "turma": "str",
    "ex_aluno": "str",
    "socio_de": "str",
    "no_grupo": "str",
    "pagamento": "str",
    "parcelas": "str",
    "oferta": "str",
    "valor": "float",
    "total": "int",
    "pago": "float",
    "sck": "str",
    "transacao": "str"
   }
  ],
  "filtro_oferta": [],
  "fora_da_oferta": "int",
  "nao_aprovadas": "int",
  "fetchedAt": "str"
 },
 "emv-senior": {
  "vendas": "int",
  "faturamento_bruto": "int",
  "faturamento_liquido": "int",
  "ticket_medio": "int",
  "ticket_medio_liquido": "int",
  "ultima_venda": "null",
  "cancelados": "int",
  "ignorados_teste": "int",
  "participantes": "int",
  "possiveis": "int",
  "conversao_possiveis": "int",
  "por_ingresso": [],
  "por_origem": [],
  "por_possivel": [],
  "por_turma": [],
  "univ_por_ingresso": {
   "GERAL": "int",
   "VIP": "int",
   "MESTRE": "int"
  },
  "univ_por_origem": {
   "MV": "int",
   "Ex aluno": "int",
   "MV - SÓCIO": "int",
   "Não encontrado": "int",
   "Ex-DSV": "int",
   "Ex Sênior": "int",
   "Tráfego": "int"
  },
  "sem_liquido": "int",
  "sem_ingresso": "int",
  "sem_origem": "int",
  "sem_possivel": "int",
  "colunas_extras": [],
  "compradores": [],
  "fetchedAt": "str"
 },
 "emv-direto": {
  "bases": [
   {
    "id": "str",
    "nome": "str",
    "tamanho": "int",
    "entraram": "int",
    "nao_entraram": "int",
    "pct": "float",
    "campos": [
     "str"
    ],
    "entrantes": [
     {
      "nome": "…",
      "email": "…",
      "telefone": "…",
      "documento": "…",
      "cidade": "…",
      "estado": "…",
      "turma": "…",
      "instrucao": "…"
     }
    ],
    "erro": "null"
   }
  ],
  "comparecimento": {
   "resumo": {
    "grupo": "int",
    "pico": "int",
    "equipe": "int",
    "vendas": "int",
    "comparecimento": "float",
    "conv_grupo": "int",
    "conv_pico": "int"
   },
   "serie": [
    {
     "hora": "str",
     "audiencia": "int",
     "variacao": "null"
    }
   ],
   "erro": "null"
  },
  "total_base": "int",
  "grupo": {
   "ingressos": "int",
   "no_grupo": "int",
   "saidas": "int",
   "evasao": "float",
   "compradores_mv": "int",
   "compradores_lista": [
    {
     "data_compra": "str",
     "nome": "str",
     "documento": "str",
     "email": "str",
     "telefone": "str",
     "cep": "str",
     "cidade": "str",
     "estado": "str",
     "bairro": "str"
    }
   ],
   "byDay": [
    {
     "date": "str",
     "count": "int"
    }
   ],
   "porEstado": [
    {
     "uf": "str",
     "entradas": "int",
     "saidas": "int",
     "saldo": "int"
    }
   ],
   "porDiaEstado": [
    {
     "date": "str",
     "uf": "str",
     "entradas": "int",
     "saidas": "int",
     "saldo": "int"
    }
   ],
   "totais": {
    "entradas": "int",
    "saidas": "int",
    "saldo": "int"
   },
   "erro": "null"
  },
  "fetchedAt": "str"
 },
 "emv-online": {
  "vendas": "int",
  "faturamento": "float",
  "ticket_medio": "float",
  "ultima_venda": "str",
  "possiveis": "int",
  "possiveis_sem_marcacao": "int",
  "por_estado": {
   "SP": "int",
   "PR": "int",
   "DF": "int",
   "RS": "int",
   "SC": "int",
   "MG": "int",
   "GO": "int",
   "PA": "int",
   "BA": "int",
   "PE": "int",
   "ES": "int",
   "RJ": "int",
   "CE": "int",
   "PI": "int",
   "AL": "int",
   "RO": "int",
   "MS": "int",
   "RN": "int",
   "TO": "int",
   "AC": "int"
  },
  "por_instrucao": {
   "MV": "int",
   "SÊNIOR": "int",
   "MV - SÓCIO": "int",
   "Ex aluno ou não localizado": "int",
   "AVANÇADO": "int"
  },
  "por_turma": {
   "T10": "int",
   "T29": "int",
   "T23": "int",
   "T14": "int",
   "T17": "int",
   "T31": "int",
   "T32": "int",
   "T25": "int",
   "T22": "int",
   "T20": "int",
   "T24": "int",
   "T16": "int",
   "T19": "int",
   "T30": "int",
   "T18": "int",
   "T15": "int",
   "T11": "int",
   "T12": "int",
   "T7": "int",
   "T29.2": "int",
   "T35": "int",
   "T6": "int",
   "T34": "int",
   "Ex aluno ou não localizado": "int",
   "T21": "int",
   "T33": "int",
   "T38": "int",
   "T36": "int",
   "T28": "int",
   "T27": "int"
  },
  "compradores": [
   {
    "nome": "str",
    "telefone": "str",
    "cidade": "str",
    "estado": "str",
    "instrucao": "str",
    "turma": "str",
    "data": "str",
    "possivel": "bool",
    "possivel_raw": "str"
   }
  ],
  "fetchedAt": "str"
 },
 "emv-trafego": {
  "periodo": {
   "de": "str",
   "ate": "str"
  },
  "investimento": "float",
  "impressoes": "int",
  "reach": "int",
  "video_views": "int",
  "cliques": "int",
  "page_views": "int",
  "ctr": "float",
  "cpc": "float",
  "cpm": "float",
  "connect_rate": "float",
  "conv_pagina": "float",
  "conv_venda": "float",
  "roas": "float",
  "cac": "float",
  "vendas": "int",
  "faturamento": "float",
  "vendas_por_plataforma": {
   "Facebook": "int",
   "Instagram": "int"
  },
  "vendas_lista": [
   {
    "data": "str",
    "nome": "str",
    "plataforma": "str",
    "ingresso": "str",
    "instrucao": "str",
    "estado": "str",
    "valor": "int",
    "sck": "str"
   }
  ],
  "checkout_pago": "int",
  "checkout_por_plataforma": {
   "Facebook": "int",
   "Instagram": "int"
  },
  "checkout_lista": [
   {
    "data": "str",
    "nome": "str",
    "telefone": "str",
    "ingresso": "str",
    "plataforma": "str"
   }
  ],
  "vendas_total_emv": "int",
  "vendas_organico": "int",
  "por_dia": [
   {
    "date": "str",
    "spend": "float",
    "impr": "int",
    "clicks": "int",
    "pv": "int",
    "checkout": "int",
    "vendas": "int",
    "fat": "int"
   }
  ],
  "fetchedAt": "str"
 },
 "emv": {
  "vendas": "int",
  "faturamento": "int",
  "ticket_medio": "float",
  "ingressos": {
   "Mestre": "int",
   "VIP": "int",
   "Geral": "int"
  },
  "vendas_por_tipo": {
   "Mestre": "int",
   "VIP": "int",
   "Geral": "int"
  },
  "fat_por_tipo": {
   "Mestre": "int",
   "VIP": "int",
   "Geral": "int"
  },
  "ticket_por_tipo": {
   "Mestre": "int",
   "VIP": "int",
   "Geral": "int"
  },
  "fat_ingressos": "int",
  "fat_upgrade": "int",
  "fat_total": "int",
  "vendas_upgrade": {
   "Geral para Mestre": "int"
  },
  "vendas_upgrade_total": "int",
  "dist": {
   "turma": {
    "Ex aluno ou não localizado": "int",
    "T15": "int",
    "T29": "int",
    "T16": "int",
    "T10": "int",
    "T17": "int",
    "T14": "int",
    "T19": "int",
    "T30": "int",
    "T25": "int",
    "T22": "int",
    "T32": "int",
    "T34": "int",
    "T35": "int",
    "T11": "int",
    "T28": "int",
    "T20": "int",
    "T31": "int",
    "T12": "int",
    "T29.2": "int",
    "T21": "int",
    "T27": "int",
    "T6": "int",
    "T5": "int",
    "T23": "int",
    "T38": "int",
    "T26": "int",
    "T33": "int",
    "T18": "int",
    "T36": "int"
   },
   "instrucao": {
    "MV": "int",
    "SÊNIOR": "int",
    "Ex aluno ou não localizado": "int",
    "MV - SÓCIO": "int",
    "AVANÇADO": "int",
    "SÊNIOR - SÓCIO": "int",
    "AVANÇADO - SÓCIO": "int",
    "MESTRE VERMELHO": "int",
    "MESTRE - SÓCIO": "int",
    "MESTRE": "int"
   },
   "estado": {
    "SP": "int",
    "MG": "int",
    "PR": "int",
    "RJ": "int",
    "RS": "int",
    "SC": "int",
    "DF": "int",
    "BA": "int",
    "MS": "int",
    "GO": "int",
    "AM": "int",
    "MT": "int",
    "ES": "int",
    "TO": "int",
    "PE": "int",
    "SE": "int",
    "RN": "int",
    "CE": "int",
    "RO": "int",
    "AL": "int",
    "PB": "int",
    "PA": "int"
   },
   "sck": {
    "direto|direto|grupo-mv|direto|direto": "int",
    "emv_2025": "int",
    "direto|direto|comercial|direto|direto": "int",
    "direto|direto|direto|direto|direto": "int",
    "direto|direto|aulas-mv|direto|direto": "int",
    "comercial": "int",
    "direto|direto|clinica|direto|direto": "int",
    "ActiveCampaign|email|[SEM JUN26] CPL3 - 3 - PITCH (Copiar)|direto|[ABERTO] Lote 1 do Encontro Time Vértice Brasil 🚀": "int",
    "zoom|chat|direto|direto|direto": "int",
    "—": "int",
    "direto|direto|comercial-jonathan|direto|direto": "int",
    "ActiveCampaign|email|[EMV] ALUNOS MV - EMAIL 1 (Copiar)|direto|O que vai acontecer em São Paulo (4 a 6 de agosto)?": "int",
    "24-07|direto|aula-zoom-24-07|direto|direto": "int",
    "ActiveCampaign|email|[EMV] ALUNOS MV - EMAIL 1 (Copiar)|direto|O que vai acontecer em São Paulo (4 a 6 de agosto)": "int",
    "ActiveCampaign|email|[SEGUNDA] [BASE2] LIVE DIRETO AO PONTO (Copiar)|direto|4 a 6 de agosto, São Paulo Você vai estar lá?": "int",
    "ig|paid|120247128184020132|120247128184200132|120247128184380132": "int",
    "direto|direto|imersao-jun26|direto|direto": "int",
    "HOTMART_SALES_AGENT": "int",
    "direto|direto|secretaria|direto|direto": "int",
    "FB|00 - 7D INSTAGRAM [SP]|120246989880540132|[CF][EMV][VENDAS][PM] SP|120246989880570132|Instagram_Feed|CRIATIVO_01_LOGO - APRESENTAÇÃO|120246989880160132": "int",
    "whatsapp|grupo|api|direto|FIRSTNAME , a porta que você abriu te abre novas possibilidades": "int",
    "FB|00 - ALUNOS SP|120247127243990132|[CF][EMV][VENDAS][PQ] SUDESTE/CENTROESTE/SUL... 2.0|120247127244000132|Facebook_Stories|CRIATIVO_04_LOGO - APRESENTAÇÃO|120247127244020132": "int"
   },
   "pagamento": {
    "CREDIT_CARD": "int",
    "PIX": "int",
    "CartaoDeCredito": "int",
    "BILLET": "int",
    "SaldoHotmart+CREDIT_CARD": "int",
    "BoletoBancario": "int"
   },
   "parcelas": {
    "1x": "int",
    "12x": "int",
    "3x": "int",
    "2x": "int",
    "6x": "int",
    "4x": "int",
    "5x": "int",
    "10x": "int",
    "8x": "int",
    "9x": "int",
    "7x": "int"
   },
   "grupo": {
    "Sim": "int",
    "Não": "int"
   },
   "ex_aluno": {
    "Não": "int",
    "ALUNO": "int",
    "ALUNO - SÓCIO": "int",
    "SÊNIOR": "int",
    "MV": "int"
   },
   "possivel": {
    "SIM": "int",
    "NÃO": "int"
   }
  },
  "por_dia": [
   {
    "date": "str",
    "count": "int",
    "fat": "int"
   }
  ],
  "compradores": [
   {
    "data": "str",
    "ano": "int",
    "nome": "str",
    "email": "str",
    "telefone": "str",
    "tipo": "str",
    "tipo_base": "str",
    "upgrade": "str",
    "valor": "int",
    "turma": "str",
    "instrucao": "str",
    "estado": "str",
    "cidade": "str",
    "sck": "str",
    "pagamento": "str",
    "parcelas": "str",
    "grupo": "str",
    "possivel": "bool",
    "origem": "str"
   }
  ],
  "renovacoes": [
   {
    "data": "str",
    "nome": "str",
    "email": "str",
    "telefone": "str",
    "cidade": "str",
    "estado": "str",
    "produto": "str",
    "tipo": "str",
    "instrucao": "str",
    "turma": "str",
    "upgrade": "str",
    "origem": "str"
   }
  ],
  "mestres": [
   {
    "nome": "str",
    "email": "str",
    "telefone": "str",
    "grupo": "str",
    "turma": "str",
    "tipo": "str",
    "instrucao": "str",
    "estado": "str",
    "upgrade": "str",
    "origem": "str"
   }
  ],
  "upgrade_compradores": [
   {
    "data": "str",
    "nome": "str",
    "email": "str",
    "telefone": "str",
    "produto": "str",
    "estado": "str",
    "valor": "int"
   }
  ],
  "report": {
   "compradores": {
    "vendas_2025": "int",
    "vendas_2026": "int",
    "renovacao_pav": "int",
    "total": "int",
    "possiveis": "int",
    "mestres_convidados": "int"
   },
   "tipos_vendidos": [
    {
     "tipo": "str",
     "qtd": "int"
    }
   ],
   "tipos_total": "int",
   "participantes": [
    {
     "tipo": "str",
     "qtd": "int"
    }
   ],
   "participantes_total": "int",
   "faturamento": [
    {
     "tipo": "str",
     "bruto": "int",
     "liquido": "float"
    }
   ],
   "faturamento_geral": {
    "bruto": "int",
    "liquido": "float"
   },
   "upgrades": {
    "Geral para Mestre": "int"
   }
  },
  "fetchedAt": "str"
 },
 "evento": {
  "DSV 21": {
   "period": {
    "start": "str",
    "end": "str"
   },
   "ingressos": "int",
   "ativacoes": "null",
   "grupo": "int",
   "pesquisa": "int",
   "ficha_interesse_sim": "int",
   "pct_interesse_pav": "float",
   "detail": [
    {
     "nome": "str",
     "doc": "str",
     "email": "str",
     "tel": "str",
     "grupo": "str",
     "pesquisa": "str",
     "ativacao": "str",
     "ficha_interesse": "str",
     "n_area": "str",
     "n_trab_hf": "str",
     "n_fat": "str",
     "n_objetivo": "str",
     "n_part": "str",
     "n_dific": "str",
     "o_profissao": "str",
     "o_espera": "str",
     "o_part": "str",
     "o_interesse": "str",
     "ja_participou": "str",
     "qtd_participou": "str",
     "ja_participou_pav": "str",
     "e_aluno": "str",
     "instrucao": "str",
     "survey": "str",
     "data_compra": "str",
     "data_ativacao": "str",
     "data_contato": "str",
     "t_contato": "null",
     "t_ativacao": "null",
     "t_sla": "null"
    }
   ],
   "vendas_pav": "int",
   "showup_pitch": "int",
   "tx_conv_pitch": "float",
   "lives": [
    {
     "aula": "int",
     "is_pitch": "bool",
     "label": "str",
     "views": "int",
     "peak": "int",
     "avg_time": "int",
     "retention": "null",
     "unique": "int",
     "tx_showup": "int",
     "video_id": "str",
     "video_url": "str",
     "chat": [
      "…"
     ]
    }
   ],
   "avg_t_contato": "null",
   "avg_t_ativacao": "null",
   "avg_t_sla": "int",
   "sla_n": "int"
  },
  "DSV 22": {
   "period": {
    "start": "str",
    "end": "str"
   },
   "ingressos": "int",
   "ativacoes": "null",
   "grupo": "int",
   "pesquisa": "int",
   "ficha_interesse_sim": "int",
   "pct_interesse_pav": "int",
   "detail": [
    {
     "nome": "str",
     "doc": "str",
     "email": "str",
     "tel": "str",
     "grupo": "str",
     "pesquisa": "str",
     "ativacao": "str",
     "ficha_interesse": "str",
     "n_area": "str",
     "n_trab_hf": "str",
     "n_fat": "str",
     "n_objetivo": "str",
     "n_part": "str",
     "n_dific": "str",
     "o_profissao": "str",
     "o_espera": "str",
     "o_part": "str",
     "o_interesse": "str",
     "ja_participou": "str",
     "qtd_participou": "str",
     "ja_participou_pav": "str",
     "e_aluno": "str",
     "instrucao": "str",
     "survey": "str",
     "data_compra": "str",
     "data_ativacao": "str",
     "data_contato": "str",
     "t_contato": "null",
     "t_ativacao": "null",
     "t_sla": "null"
    }
   ],
   "vendas_pav": "int",
   "showup_pitch": "int",
   "tx_conv_pitch": "int",
   "lives": [
    {
     "aula": "int",
     "is_pitch": "bool",
     "label": "str",
     "views": "int",
     "peak": "int",
     "avg_time": "int",
     "retention": "null",
     "unique": "int",
     "tx_showup": "int",
     "video_id": "str",
     "video_url": "str",
     "chat": [
      "…"
     ]
    }
   ],
   "avg_t_contato": "null",
   "avg_t_ativacao": "null",
   "avg_t_sla": "null",
   "sla_n": "int"
  },
  "DSV 23": {
   "period": {
    "start": "str",
    "end": "str"
   },
   "ingressos": "int",
   "ativacoes": "null",
   "grupo": "int",
   "pesquisa": "int",
   "ficha_interesse_sim": "int",
   "pct_interesse_pav": "float",
   "detail": [
    {
     "nome": "str",
     "doc": "str",
     "email": "str",
     "tel": "str",
     "grupo": "str",
     "pesquisa": "str",
     "ativacao": "str",
     "ficha_interesse": "str",
     "n_area": "str",
     "n_trab_hf": "str",
     "n_fat": "str",
     "n_objetivo": "str",
     "n_part": "str",
     "n_dific": "str",
     "o_profissao": "str",
     "o_espera": "str",
     "o_part": "str",
     "o_interesse": "str",
     "ja_participou": "str",
     "qtd_participou": "str",
     "ja_participou_pav": "str",
     "e_aluno": "str",
     "instrucao": "str",
     "survey": "str",
     "data_compra": "str",
     "data_ativacao": "str",
     "data_contato": "str",
     "t_contato": "null",
     "t_ativacao": "null",
     "t_sla": "null"
    }
   ],
   "vendas_pav": "int",
   "showup_pitch": "int",
   "tx_conv_pitch": "float",
   "lives": [
    {
     "aula": "int",
     "is_pitch": "bool",
     "label": "str",
     "views": "int",
     "peak": "int",
     "avg_time": "int",
     "retention": "null",
     "unique": "int",
     "tx_showup": "float",
     "video_id": "str",
     "video_url": "str",
     "chat": [
      "…"
     ]
    }
   ],
   "avg_t_contato": "null",
   "avg_t_ativacao": "null",
   "avg_t_sla": "null",
   "sla_n": "int"
  },
  "DSV 24": {
   "period": {
    "start": "str",
    "end": "str"
   },
   "ingressos": "int",
   "ativacoes": "null",
   "grupo": "int",
   "pesquisa": "int",
   "ficha_interesse_sim": "int",
   "pct_interesse_pav": "float",
   "detail": [
    {
     "nome": "str",
     "doc": "str",
     "email": "str",
     "tel": "str",
     "grupo": "str",
     "pesquisa": "str",
     "ativacao": "str",
     "ficha_interesse": "str",
     "n_area": "str",
     "n_trab_hf": "str",
     "n_fat": "str",
     "n_objetivo": "str",
     "n_part": "str",
     "n_dific": "str",
     "o_profissao": "str",
     "o_espera": "str",
     "o_part": "str",
     "o_interesse": "str",
     "ja_participou": "str",
     "qtd_participou": "str",
     "ja_participou_pav": "str",
     "e_aluno": "str",
     "instrucao": "str",
     "survey": "str",
     "data_compra": "str",
     "data_ativacao": "str",
     "data_contato": "str",
     "t_contato": "null",
     "t_ativacao": "null",
     "t_sla": "null"
    }
   ],
   "vendas_pav": "null",
   "showup_pitch": "int",
   "tx_conv_pitch": "null",
   "lives": [
    {
     "aula": "int",
     "is_pitch": "bool",
     "label": "str",
     "views": "int",
     "peak": "int",
     "avg_time": "int",
     "retention": "null",
     "unique": "int",
     "tx_showup": "float",
     "video_id": "str",
     "video_url": "str",
     "chat": [
      "…"
     ]
    }
   ],
   "avg_t_contato": "null",
   "avg_t_ativacao": "null",
   "avg_t_sla": "null",
   "sla_n": "int"
  },
  "DSV 25": {
   "period": {
    "start": "str",
    "end": "str"
   },
   "ingressos": "int",
   "ativacoes": "int",
   "grupo": "int",
   "pesquisa": "int",
   "ficha_interesse_sim": "int",
   "pct_interesse_pav": "float",
   "detail": [
    {
     "nome": "str",
     "doc": "str",
     "email": "str",
     "tel": "str",
     "grupo": "str",
     "pesquisa": "str",
     "ativacao": "str",
     "ficha_interesse": "str",
     "n_area": "str",
     "n_trab_hf": "str",
     "n_fat": "str",
     "n_objetivo": "str",
     "n_part": "str",
     "n_dific": "str",
     "o_profissao": "str",
     "o_espera": "str",
     "o_part": "str",
     "o_interesse": "str",
     "ja_participou": "str",
     "qtd_participou": "str",
     "ja_participou_pav": "str",
     "e_aluno": "str",
     "instrucao": "str",
     "survey": "str",
     "data_compra": "str",
     "data_ativacao": "str",
     "data_contato": "str",
     "t_contato": "null",
     "t_ativacao": "null",
     "t_sla": "float"
    }
   ],
   "vendas_pav": "null",
   "showup_pitch": "int",
   "tx_conv_pitch": "null",
   "lives": [
    {
     "aula": "int",
     "is_pitch": "bool",
     "label": "str",
     "views": "int",
     "peak": "int",
     "avg_time": "int",
     "retention": "null",
     "unique": "int",
     "tx_showup": "float",
     "video_id": "str",
     "video_url": "str",
     "chat": [
      "…"
     ]
    }
   ],
   "avg_t_contato": "float",
   "avg_t_ativacao": "float",
   "avg_t_sla": "float",
   "sla_n": "int"
  },
  "DSV 26": {
   "period": {
    "start": "str",
    "end": "str"
   },
   "ingressos": "int",
   "ativacoes": "int",
   "grupo": "int",
   "pesquisa": "int",
   "ficha_interesse_sim": "int",
   "pct_interesse_pav": "int",
   "detail": [
    {
     "nome": "str",
     "doc": "str",
     "email": "str",
     "tel": "str",
     "grupo": "str",
     "pesquisa": "str",
     "ativacao": "str",
     "ficha_interesse": "str",
     "n_area": "str",
     "n_trab_hf": "str",
     "n_fat": "str",
     "n_objetivo": "str",
     "n_part": "str",
     "n_dific": "str",
     "o_profissao": "str",
     "o_espera": "str",
     "o_part": "str",
     "o_interesse": "str",
     "ja_participou": "str",
     "qtd_participou": "str",
     "ja_participou_pav": "str",
     "e_aluno": "str",
     "instrucao": "str",
     "survey": "str",
     "data_compra": "str",
     "data_ativacao": "str",
     "data_contato": "str",
     "t_contato": "float",
     "t_ativacao": "null",
     "t_sla": "null"
    }
   ],
   "vendas_pav": "null",
   "showup_pitch": "int",
   "tx_conv_pitch": "null",
   "lives": [
    {
     "aula": "int",
     "is_pitch": "bool",
     "label": "str",
     "views": "int",
     "peak": "int",
     "avg_time": "int",
     "retention": "null",
     "unique": "int",
     "tx_showup": "int",
     "video_id": "str",
     "video_url": "str",
     "chat": [
      "…"
     ]
    }
   ],
   "avg_t_contato": "float",
   "avg_t_ativacao": "float",
   "avg_t_sla": "float",
   "sla_n": "int"
  },
  "DSV 27": {
   "period": {
    "start": "str",
    "end": "str"
   },
   "ingressos": "int",
   "ativacoes": "int",
   "grupo": "int",
   "pesquisa": "int",
   "ficha_interesse_sim": "int",
   "pct_interesse_pav": "float",
   "detail": [
    {
     "nome": "str",
     "doc": "str",
     "email": "str",
     "tel": "str",
     "grupo": "str",
     "pesquisa": "str",
     "ativacao": "str",
     "ficha_interesse": "str",
     "n_area": "str",
     "n_trab_hf": "str",
     "n_fat": "str",
     "n_objetivo": "str",
     "n_part": "str",
     "n_dific": "str",
     "o_profissao": "str",
     "o_espera": "str",
     "o_part": "str",
     "o_interesse": "str",
     "ja_participou": "str",
     "qtd_participou": "str",
     "ja_participou_pav": "str",
     "e_aluno": "str",
     "instrucao": "str",
     "survey": "str",
     "data_compra": "str",
     "data_ativacao": "str",
     "data_contato": "str",
     "t_contato": "null",
     "t_ativacao": "null",
     "t_sla": "float"
    }
   ],
   "vendas_pav": "null",
   "showup_pitch": "null",
   "tx_conv_pitch": "null",
   "lives": [],
   "avg_t_contato": "null",
   "avg_t_ativacao": "null",
   "avg_t_sla": "float",
   "sla_n": "int"
  }
 },
 "live-disparos-atm1": {
  "canais": {
   "email": {
    "disparos": [
     {
      "data": "…",
      "evento": "…",
      "objetivo": "…",
      "lista": "…",
      "copy": "…",
      "horario": "…",
      "agendado": "…",
      "status": "…",
      "tipo": "…",
      "obs": "…",
      "enviados": "…",
      "entregues": "…",
      "abertos": "…",
      "cliques": "…",
      "falhas": "…",
      "custo_brl": "…"
     }
    ],
    "totals": {
     "count": "int",
     "enviados": "int",
     "entregues": "int",
     "abertos": "int",
     "cliques": "int",
     "falhas": "int",
     "pct_entrega": "int",
     "pct_abertura": "float",
     "pct_clique": "int",
     "custo_brl": "null"
    }
   },
   "api": {
    "disparos": [
     {
      "data": "…",
      "evento": "…",
      "objetivo": "…",
      "lista": "…",
      "copy": "…",
      "horario": "…",
      "agendado": "…",
      "status": "…",
      "tipo": "…",
      "obs": "…",
      "enviados": "…",
      "entregues": "…",
      "abertos": "…",
      "cliques": "…",
      "falhas": "…",
      "custo_brl": "…"
     }
    ],
    "totals": {
     "count": "int",
     "enviados": "int",
     "entregues": "int",
     "abertos": "int",
     "cliques": "int",
     "falhas": "int",
     "pct_entrega": "float",
     "pct_abertura": "float",
     "pct_clique": "float",
     "custo_brl": "float"
    }
   },
   "ligacao": {
    "disparos": [
     {
      "data": "…",
      "evento": "…",
      "objetivo": "…",
      "lista": "…",
      "copy": "…",
      "horario": "…",
      "agendado": "…",
      "status": "…",
      "tipo": "…",
      "obs": "…",
      "enviados": "…",
      "entregues": "…",
      "abertos": "…",
      "cliques": "…",
      "falhas": "…",
      "custo_brl": "…"
     }
    ],
    "totals": {
     "count": "int",
     "enviados": "int",
     "entregues": "int",
     "abertos": "int",
     "cliques": "int",
     "falhas": "int",
     "pct_entrega": "float",
     "pct_abertura": "int",
     "pct_clique": "null",
     "custo_brl": "null"
    }
   },
   "sms": {
    "disparos": [],
    "totals": {
     "count": "int",
     "enviados": "int",
     "entregues": "int",
     "abertos": "int",
     "cliques": "int",
     "falhas": "int",
     "pct_entrega": "null",
     "pct_abertura": "null",
     "pct_clique": "null",
     "custo_brl": "null"
    }
   }
  },
  "totals": {
   "enviados": "int",
   "entregues": "int",
   "abertos": "int",
   "cliques": "int",
   "falhas": "int",
   "custo_brl": "float",
   "por_canal": {
    "email": "int",
    "api": "int",
    "ligacao": "int",
    "sms": "int"
   },
   "pct_entrega": "float",
   "pct_abertura": "float",
   "pct_clique": "float"
  },
  "fetchedAt": "str"
 },
 "live-disparos-atm2": {
  "canais": {
   "api": {
    "disparos": [],
    "totals": {
     "count": "int",
     "enviados": "int",
     "entregues": "int",
     "abertos": "int",
     "cliques": "int",
     "falhas": "int",
     "pct_entrega": "null",
     "pct_abertura": "null",
     "pct_clique": "null",
     "custo_brl": "int"
    }
   },
   "email": {
    "disparos": [],
    "totals": {
     "count": "int",
     "enviados": "int",
     "entregues": "int",
     "abertos": "int",
     "cliques": "int",
     "falhas": "int",
     "pct_entrega": "null",
     "pct_abertura": "null",
     "pct_clique": "null",
     "custo_brl": "null"
    }
   },
   "sms": {
    "disparos": [],
    "totals": {
     "count": "int",
     "enviados": "int",
     "entregues": "int",
     "abertos": "int",
     "cliques": "int",
     "falhas": "int",
     "pct_entrega": "null",
     "pct_abertura": "null",
     "pct_clique": "null",
     "custo_brl": "null"
    }
   },
   "ligacao": {
    "disparos": [],
    "totals": {
     "count": "int",
     "enviados": "int",
     "entregues": "int",
     "abertos": "int",
     "cliques": "int",
     "falhas": "int",
     "pct_entrega": "null",
     "pct_abertura": "null",
     "pct_clique": "null",
     "custo_brl": "null"
    }
   },
   "grupo": {
    "disparos": [],
    "totals": {
     "count": "int",
     "enviados": "int",
     "entregues": "int",
     "abertos": "int",
     "cliques": "int",
     "falhas": "int",
     "pct_entrega": "null",
     "pct_abertura": "null",
     "pct_clique": "null",
     "custo_brl": "null"
    }
   }
  },
  "totals": {
   "enviados": "int",
   "entregues": "int",
   "abertos": "int",
   "cliques": "int",
   "falhas": "int",
   "custo_brl": "int",
   "por_canal": {
    "api": "int",
    "email": "int",
    "sms": "int",
    "ligacao": "int",
    "grupo": "int"
   },
   "pct_entrega": "null",
   "pct_abertura": "null",
   "pct_clique": "null"
  },
  "fetchedAt": "str"
 },
 "live-disparos": {
  "canais": {
   "email": {
    "disparos": [
     {
      "data": "…",
      "evento": "…",
      "objetivo": "…",
      "lista": "…",
      "copy": "…",
      "horario": "…",
      "agendado": "…",
      "status": "…",
      "tipo": "…",
      "obs": "…",
      "enviados": "…",
      "entregues": "…",
      "abertos": "…",
      "cliques": "…",
      "falhas": "…",
      "custo_brl": "…"
     }
    ],
    "totals": {
     "count": "int",
     "enviados": "int",
     "entregues": "int",
     "abertos": "int",
     "cliques": "int",
     "falhas": "int",
     "pct_entrega": "float",
     "pct_abertura": "float",
     "pct_clique": "float",
     "custo_brl": "null"
    }
   },
   "api": {
    "disparos": [
     {
      "data": "…",
      "evento": "…",
      "objetivo": "…",
      "lista": "…",
      "copy": "…",
      "horario": "…",
      "agendado": "…",
      "status": "…",
      "tipo": "…",
      "obs": "…",
      "enviados": "…",
      "entregues": "…",
      "abertos": "…",
      "cliques": "…",
      "falhas": "…",
      "custo_brl": "…"
     }
    ],
    "totals": {
     "count": "int",
     "enviados": "int",
     "entregues": "int",
     "abertos": "int",
     "cliques": "int",
     "falhas": "int",
     "pct_entrega": "float",
     "pct_abertura": "float",
     "pct_clique": "float",
     "custo_brl": "float"
    }
   },
   "ligacao": {
    "disparos": [],
    "totals": {
     "count": "int",
     "enviados": "int",
     "entregues": "int",
     "abertos": "int",
     "cliques": "int",
     "falhas": "int",
     "pct_entrega": "null",
     "pct_abertura": "null",
     "pct_clique": "null",
     "custo_brl": "null"
    }
   },
   "sms": {
    "disparos": [],
    "totals": {
     "count": "int",
     "enviados": "int",
     "entregues": "int",
     "abertos": "int",
     "cliques": "int",
     "falhas": "int",
     "pct_entrega": "null",
     "pct_abertura": "null",
     "pct_clique": "null",
     "custo_brl": "null"
    }
   }
  },
  "totals": {
   "enviados": "int",
   "entregues": "int",
   "abertos": "int",
   "cliques": "int",
   "falhas": "int",
   "custo_brl": "float",
   "por_canal": {
    "email": "int",
    "api": "int",
    "ligacao": "int",
    "sms": "int"
   },
   "pct_entrega": "float",
   "pct_abertura": "float",
   "pct_clique": "int"
  },
  "fetchedAt": "str"
 },
 "live-leads-atm1": {
  "base": {
   "total": "int",
   "telefone": "int"
  },
  "leads": {
   "total": "int",
   "entrou_grupo": "int",
   "byDay": [
    {
     "date": "str",
     "count": "int"
    }
   ],
   "rows": [
    {
     "data": "str",
     "nome": "str",
     "email": "str",
     "telefone": "str",
     "utm_source": "str",
     "utm_medium": "str",
     "utm_campaign": "str",
     "utm_content": "str",
     "utm_term": "str",
     "entrou_grupo": "str",
     "estado": "str",
     "ja_ht": "str",
     "qtas_vezes": "str",
     "ja_aluno": "str"
    }
   ]
  },
  "ingressos": {
   "total": "int",
   "byDay": [
    {
     "date": "str",
     "count": "int"
    }
   ]
  },
  "fetchedAt": "str"
 },
 "live-leads-atm2": {
  "base": {
   "total": "int",
   "telefone": "int"
  },
  "leads": {
   "total": "int",
   "entrou_grupo": "int",
   "byDay": [
    {
     "date": "str",
     "count": "int"
    }
   ],
   "rows": [
    {
     "data": "str",
     "nome": "str",
     "email": "str",
     "telefone": "str",
     "utm_source": "str",
     "utm_medium": "str",
     "utm_campaign": "str",
     "utm_content": "str",
     "utm_term": "str",
     "entrou_grupo": "str",
     "estado": "str",
     "ja_ht": "str",
     "qtas_vezes": "str",
     "ja_aluno": "str"
    }
   ]
  },
  "ingressos": {
   "total": "int",
   "byDay": []
  },
  "fetchedAt": "str"
 },
 "live-leads": {
  "base": {
   "total": "int",
   "telefone": "int"
  },
  "leads": {
   "total": "int",
   "entrou_grupo": "int",
   "byDay": [
    {
     "date": "str",
     "count": "int"
    }
   ],
   "rows": [
    {
     "data": "str",
     "nome": "str",
     "email": "str",
     "telefone": "str",
     "utm_source": "str",
     "utm_medium": "str",
     "utm_campaign": "str",
     "utm_content": "str",
     "utm_term": "str",
     "entrou_grupo": "str",
     "estado": "str",
     "ja_ht": "str",
     "qtas_vezes": "str",
     "ja_aluno": "str"
    }
   ]
  },
  "ingressos": {
   "total": "int",
   "byDay": [
    {
     "date": "str",
     "count": "int"
    }
   ]
  },
  "fetchedAt": "str"
 },
 "sem-atm-comparecimento": {
  "dias": [
   {
    "dia": "int",
    "nome": "str",
    "resumo": {
     "leads": "int",
     "grupo": "int",
     "pico": "int",
     "equipe": "int",
     "vendas": "int",
     "comp_leads": "float",
     "comp_grupo": "float",
     "conv_leads": "float",
     "conv_grupo": "float",
     "conv_pico": "float"
    },
    "serie": [
     {
      "hora": "…",
      "audiencia": "…",
      "variacao": "…"
     }
    ],
    "erro": "null"
   }
  ],
  "fetchedAt": "str"
 },
 "sem-disparos-extra": {
  "canais": {
   "email": {
    "disparos": [
     {
      "data": "…",
      "hora": "…",
      "evento": "…",
      "status": "…",
      "enviados": "…",
      "entregues": "…",
      "pct_entrega": "…",
      "abertos": "…",
      "pct_abertura": "…",
      "cliques": "…",
      "pct_clique": "…",
      "falhas": "…",
      "tipo_chip": "…",
      "copy_nome": "…",
      "copy_url": "…",
      "copy_kind": "…"
     }
    ],
    "totals": {
     "count": "int"
    }
   },
   "sms": {
    "disparos": [
     {
      "data": "…",
      "evento": "…",
      "objetivo": "…",
      "lista": "…",
      "horario": "…",
      "status": "…",
      "tipo": "…",
      "enviados": "…",
      "entregues": "…",
      "custo_brl": "…",
      "copy_nome": "…",
      "copy_url": "…",
      "copy_kind": "…",
      "audio_id": "…"
     }
    ],
    "totals": {
     "count": "int",
     "enviados": "int",
     "entregues": "int",
     "pct_entrega": "int",
     "custo_brl": "float"
    },
    "label_entrega": "str"
   },
   "ligacao": {
    "disparos": [
     {
      "data": "…",
      "evento": "…",
      "objetivo": "…",
      "lista": "…",
      "horario": "…",
      "status": "…",
      "tipo": "…",
      "enviados": "…",
      "entregues": "…",
      "custo_brl": "…",
      "copy_nome": "…",
      "copy_url": "…",
      "copy_kind": "…",
      "audio_id": "…"
     }
    ],
    "totals": {
     "count": "int",
     "enviados": "int",
     "entregues": "int",
     "pct_entrega": "float",
     "custo_brl": "float"
    },
    "label_entrega": "str"
   }
  },
  "fetchedAt": "str"
 },
 "sem-disparos-jun2026": {
  "_cacheKey": "str",
  "from": "str",
  "to": "str",
  "period": {
   "enviados": "int",
   "abertos": "int",
   "taxa_abertura": "float",
   "cliques": "int",
   "taxa_clique": "float",
   "bounce": "int",
   "taxa_bounce": "float",
   "descadastros": "int",
   "taxa_descadastro": "float"
  },
  "byDay": [
   {
    "date": "str",
    "enviados": "int",
    "abertos": "int",
    "cliques": "int",
    "bounce": "int",
    "descadastros": "int"
   }
  ]
 },
 "sem-disparos-v2-jul2026": {
  "_cacheKey": "str",
  "from": "str",
  "to": "str",
  "canais": {
   "grupo": {
    "label": "str",
    "disparos": [
     {
      "data": "…",
      "evento": "…",
      "objetivo": "…",
      "lista": "…",
      "copy_nome": "…",
      "copy_url": "…",
      "horario": "…",
      "agendado": "…",
      "status": "…",
      "enviados": "…",
      "entregues": "…",
      "pct_entrega": "…",
      "abertos": "…",
      "pct_abertura": "…",
      "cliques": "…",
      "pct_clique": "…",
      "falhas": "…",
      "tipo": "…"
     }
    ],
    "totals": {
     "count": "int",
     "enviados": "int",
     "entregues": "int",
     "pct_entrega": "int",
     "abertos": "int",
     "pct_abertura": "int",
     "cliques": "int",
     "pct_clique": "int",
     "falhas": "int",
     "custo_brl": "null"
    }
   },
   "email": {
    "label": "str",
    "disparos": [
     {
      "data": "…",
      "evento": "…",
      "objetivo": "…",
      "lista": "…",
      "copy_nome": "…",
      "copy_url": "…",
      "horario": "…",
      "agendado": "…",
      "status": "…",
      "enviados": "…",
      "entregues": "…",
      "pct_entrega": "…",
      "abertos": "…",
      "pct_abertura": "…",
      "cliques": "…",
      "pct_clique": "…",
      "falhas": "…",
      "tipo": "…"
     }
    ],
    "totals": {
     "count": "int",
     "enviados": "int",
     "entregues": "int",
     "pct_entrega": "float",
     "abertos": "int",
     "pct_abertura": "int",
     "cliques": "int",
     "pct_clique": "float",
     "falhas": "int",
     "custo_brl": "null"
    }
   },
   "api": {
    "label": "str",
    "disparos": [
     {
      "data": "…",
      "evento": "…",
      "objetivo": "…",
      "lista": "…",
      "copy_nome": "…",
      "copy_url": "…",
      "horario": "…",
      "agendado": "…",
      "status": "…",
      "enviados": "…",
      "entregues": "…",
      "pct_entrega": "…",
      "abertos": "…",
      "pct_abertura": "…",
      "cliques": "…",
      "pct_clique": "…",
      "falhas": "…",
      "tipo": "…",
      "custo_brl": "…",
      "qtd": "…"
     }
    ],
    "totals": {
     "count": "int",
     "enviados": "int",
     "entregues": "int",
     "pct_entrega": "float",
     "abertos": "int",
     "pct_abertura": "int",
     "cliques": "int",
     "pct_clique": "int",
     "falhas": "int",
     "custo_brl": "float"
    }
   },
   "sms": {
    "label": "str",
    "disparos": [
     {
      "data": "…",
      "evento": "…",
      "objetivo": "…",
      "lista": "…",
      "copy_nome": "…",
      "copy_url": "…",
      "horario": "…",
      "agendado": "…",
      "status": "…",
      "enviados": "…",
      "entregues": "…",
      "pct_entrega": "…",
      "abertos": "…",
      "pct_abertura": "…",
      "cliques": "…",
      "pct_clique": "…",
      "falhas": "…",
      "tipo": "…",
      "custo_brl": "…",
      "qtd": "…"
     }
    ],
    "totals": {
     "count": "int",
     "enviados": "int",
     "entregues": "int",
     "pct_entrega": "int",
     "abertos": "int",
     "pct_abertura": "int",
     "cliques": "int",
     "pct_clique": "int",
     "falhas": "int",
     "custo_brl": "int"
    }
   },
   "ligacao": {
    "label": "str",
    "disparos": [
     {
      "data": "…",
      "evento": "…",
      "objetivo": "…",
      "lista": "…",
      "copy_nome": "…",
      "copy_url": "…",
      "horario": "…",
      "agendado": "…",
      "status": "…",
      "enviados": "…",
      "entregues": "…",
      "pct_entrega": "…",
      "abertos": "…",
      "pct_abertura": "…",
      "cliques": "…",
      "pct_clique": "…",
      "falhas": "…",
      "tipo": "…",
      "custo_brl": "…",
      "qtd": "…",
      "duracao": "…"
     }
    ],
    "totals": {
     "count": "int",
     "enviados": "int",
     "entregues": "int",
     "pct_entrega": "int",
     "abertos": "int",
     "pct_abertura": "int",
     "cliques": "int",
     "pct_clique": "int",
     "falhas": "int",
     "custo_brl": "int"
    }
   }
  },
  "confirmacao": {},
  "totals": {
   "canais_ativos": "int",
   "count": "int",
   "enviados": "int",
   "entregues": "int",
   "pct_entrega": "float",
   "abertos": "int",
   "pct_abertura": "float",
   "cliques": "int",
   "pct_clique": "int",
   "falhas": "int",
   "custo_brl": "float"
  },
  "fetchedAt": "str"
 },
 "sem-leads-jul2026": {
  "_cacheKey": "str",
  "from": "str",
  "to": "str",
  "leads": {
   "total": "int",
   "byDay": [
    {
     "date": "str",
     "count": "int"
    }
   ]
  },
  "whatsapp": {
   "total": "int",
   "total_saidas": "int",
   "members_active": "int",
   "pct_evasao": "int",
   "byDay": [
    {
     "date": "str",
     "count": "int"
    }
   ],
   "byDay_saidas": []
  },
  "gg_leads": {
   "total": "int",
   "byDay": [],
   "byCampaign": [],
   "byConjunto": [],
   "byCriativo": []
  },
  "backup_gg": {
   "total": "int",
   "byDay": [],
   "byCriativo": []
  },
  "backup_fb": {
   "total": "int",
   "byCriativo": []
  },
  "leads_active_by_criativo": [],
  "survey_count": "int",
  "survey_incomplete": "int",
  "survey_by_day": [],
  "survey_pct": "int",
  "survey_leads": [],
  "mql_count": "int",
  "mql_pct": "int",
  "mql_leads": [],
  "mql_by_day": [],
  "mql_by_creative_by_day": [],
  "mql_profile": {
   "utm_source": [],
   "campanha": [],
   "publico": [],
   "pagina": []
  },
  "survey_profile": {
   "utm_source": [],
   "campanha": [],
   "publico": [],
   "criativo": [],
   "pagina": []
  },
  "criativo_stats": [],
  "conjunto_stats": [],
  "campanha_stats": [],
  "lead_profile": {
   "ddd": {
    "21": "int"
   },
   "utm_source": {
    "(direto)": "int"
   },
   "criativo": {
    "(sem criativo)": "int"
   },
   "pagina": {
    "ak1/": "int"
   }
  },
  "fetchedAt": "str"
 },
 "sem-leads-jun2026": {
  "_cacheKey": "str",
  "from": "str",
  "to": "str",
  "leads": {
   "total": "int",
   "byDay": [
    {
     "date": "str",
     "count": "int"
    }
   ]
  },
  "whatsapp": {
   "total": "int",
   "total_saidas": "int",
   "members_active": "int",
   "pct_evasao": "float",
   "byDay": [
    {
     "date": "str",
     "count": "int"
    }
   ],
   "byDay_saidas": [
    {
     "date": "str",
     "count": "int"
    }
   ]
  },
  "gg_leads": {
   "total": "int",
   "byDay": [
    {
     "date": "str",
     "count": "int"
    }
   ],
   "byCampaign": {
    "23889212853": "int",
    "23889213108": "int",
    "23920047325": "int",
    "23920048690": "int",
    "23898830284": "int",
    "23898830290": "int",
    "frio": "int"
   },
   "byConjunto": {
    "200745863887": "int",
    "200745864447": "int",
    "200305889474": "int",
    "200305888034": "int",
    "198499007513": "int",
    "196527787386": "int",
    "{adgroupname}": "int"
   },
   "byCriativo": {
    "811118108636": "int",
    "811118108774": "int",
    "812069939924": "int",
    "811118108789": "int",
    "811118108798": "int",
    "811118108780": "int",
    "812069939909": "int",
    "812069939915": "int",
    "812069939906": "int",
    "811118108804": "int",
    "811118108783": "int",
    "811118108792": "int",
    "811118108765": "int",
    "812069939912": "int",
    "811118108771": "int",
    "811118108639": "int",
    "811118108807": "int",
    "811118108801": "int",
    "811118108762": "int",
    "811118108810": "int",
    "812069939918": "int",
    "812069939921": "int"
   }
  },
  "backup_gg": {
   "total": "int",
   "byDay": [],
   "byCriativo": []
  },
  "backup_fb": {
   "total": "int",
   "byCriativo": []
  },
  "leads_active_by_criativo": {
   "AD18": "int",
   "AD07": "int",
   "AD08": "int",
   "AD02": "int",
   "AD03": "int",
   "AD13": "int",
   "AD11": "int",
   "AD19": "int",
   "AD17": "int",
   "AD10": "int",
   "AD16": "int",
   "AD04": "int",
   "AD20": "int",
   "AD14": "int",
   "NOVO 01": "int",
   "NOVO 07": "int",
   "NOVO 04": "int",
   "AD05": "int",
   "NOVO 05": "int",
   "NOVO 02": "int",
   "NOVO 06": "int",
   "NOVO 03": "int"
  },
  "survey_count": "int",
  "survey_incomplete": "int",
  "survey_by_day": [
   {
    "date": "str",
    "complete": "int",
    "incomplete": "int"
   }
  ],
  "survey_pct": "float",
  "survey_leads": [
   {
    "data_resposta": "str",
    "nome": "str",
    "email": "str",
    "telefone": "str",
    "utm_source": "str",
    "utm_campaign": "str",
    "utm_medium": "str",
    "utm_content": "str",
    "utm_term": "str",
    "estado": "str",
    "renda": "str",
    "patrimonio": "str",
    "interesse": "str"
   }
  ],
  "mql_count": "int",
  "mql_pct": "float",
  "mql_leads": [
   {
    "data": "str",
    "nome": "str",
    "email": "str",
    "telefone": "str",
    "origem": "str",
    "campanha": "str",
    "conjunto": "str",
    "criativo": "str",
    "estado": "str",
    "renda": "str",
    "interesse": "str"
   }
  ],
  "mql_by_day": {
   "2026-05-28": "int",
   "2026-05-29": "int",
   "2026-05-30": "int",
   "2026-06-01": "int",
   "2026-06-02": "int",
   "2026-06-03": "int",
   "2026-06-04": "int",
   "2026-06-05": "int",
   "2026-06-06": "int",
   "2026-06-07": "int",
   "2026-06-08": "int",
   "2026-06-09": "int",
   "2026-06-10": "int",
   "2026-06-11": "int",
   "2026-06-12": "int",
   "2026-06-13": "int",
   "2026-06-14": "int",
   "2026-06-15": "int"
  },
  "mql_by_creative_by_day": {
   "AD17_VIDEO [ABR2026]": {
    "2026-05-28": "int",
    "2026-05-30": "int",
    "2026-05-31": "int",
    "2026-06-01": "int",
    "2026-06-02": "int",
    "2026-06-03": "int",
    "2026-06-04": "int",
    "2026-06-05": "int",
    "2026-06-06": "int",
    "2026-06-07": "int",
    "2026-06-08": "int",
    "2026-06-09": "int",
    "2026-06-10": "int",
    "2026-06-11": "int",
    "2026-06-12": "int",
    "2026-06-13": "int",
    "2026-06-14": "int"
   },
   "AD10": {
    "2026-05-29": "int",
    "2026-06-02": "int",
    "2026-06-05": "int",
    "2026-06-07": "int",
    "2026-06-08": "int",
    "2026-06-09": "int",
    "2026-06-11": "int",
    "2026-06-12": "int",
    "2026-06-13": "int",
    "2026-06-14": "int"
   },
   "AD17": {
    "2026-05-29": "int",
    "2026-05-30": "int",
    "2026-05-31": "int",
    "2026-06-01": "int",
    "2026-06-02": "int",
    "2026-06-03": "int",
    "2026-06-04": "int",
    "2026-06-05": "int",
    "2026-06-06": "int",
    "2026-06-07": "int",
    "2026-06-08": "int",
    "2026-06-09": "int",
    "2026-06-10": "int",
    "2026-06-11": "int",
    "2026-06-12": "int",
    "2026-06-13": "int",
    "2026-06-14": "int"
   },
   "AD10_VIDEO [ABR2026]": {
    "2026-05-31": "int",
    "2026-06-02": "int",
    "2026-06-04": "int",
    "2026-06-05": "int",
    "2026-06-06": "int",
    "2026-06-07": "int",
    "2026-06-08": "int",
    "2026-06-09": "int",
    "2026-06-10": "int",
    "2026-06-11": "int",
    "2026-06-12": "int",
    "2026-06-14": "int"
   },
   "811118108774": {
    "2026-06-03": "int"
   },
   "{{ad.name}}": {
    "2026-06-05": "int",
    "2026-06-13": "int",
    "2026-06-15": "int"
   },
   "811118108636": {
    "2026-06-05": "int",
    "2026-06-11": "int",
    "2026-06-13": "int",
    "2026-06-14": "int"
   },
   "CRIATIVO_6_1.0_SEMINÁRIO_JUNHO_2026": {
    "2026-06-06": "int"
   },
   "811118108798": {
    "2026-06-06": "int"
   },
   "CRIATIVO_03_SEMINÁRIO_JUNHO_2026": {
    "2026-06-06": "int",
    "2026-06-08": "int"
   },
   "CRIATIVO_02_SEMINÁRIO_JUNHO_2026": {
    "2026-06-08": "int"
   },
   "CRIATIVO_05_SEMINÁRIO_JUNHO_2026": {
    "2026-06-08": "int"
   },
   "link_in_bio": {
    "2026-06-08": "int",
    "2026-06-09": "int",
    "2026-06-10": "int",
    "2026-06-12": "int"
   },
   "CRIATIVO_06_SEMINÁRIO_CAIXINHA_JUNHO_2026": {
    "2026-06-08": "int"
   },
   "#VALUE!": {
    "2026-06-09": "int",
    "2026-06-13": "int"
   },
   "812069939909": {
    "2026-06-09": "int",
    "2026-06-12": "int"
   },
   "AD02_VIDEO_MV_ABR2026": {
    "2026-06-11": "int"
   },
   "812069939924": {
    "2026-06-12": "int"
   }
  },
  "mql_profile": {
   "utm_source": {
    "FB": "int",
    "GoogleAds": "int",
    "(direto)": "int",
    "youtube": "int",
    "ig": "int",
    "fb": "int"
   },
   "campanha": {
    "[CF][SEM_JUN2026][ABO][LEADS][LAL_COMBO_SV]": "int",
    "[CF][SEM_JUN2026][LEADS][CBO][MIX DE PÚBLICOS]": "int",
    "[SEM_JUN2026][LEADS][BM2][LAL]": "int",
    "MIX_INTERESSES": "int",
    "[SEM_JUN2026][LEADS][BM2]": "int",
    "[GS][SEM_JUN2026][ABO][LEADS][#02 (BEST?)]": "int",
    "CBO_MIX_LEADS": "int",
    "23889213108": "int",
    "CBO_MIX_LEADS_SEM_JUN2026": "int",
    "[CF][SEM_JUN2026][ABO][LEADS][FINANCAS][TESTE_PAGINAS][SP-BSB]": "int",
    "[CF][SEM_JUN2026][LEADS][ABO][PF][SPPF LOOKALIKE 1 A 10%]": "int",
    "RJ_CBO_MIX_LEADS_SEM_JUN2026_RJ": "int",
    "{{campaign.name}}": "int",
    "[CF][SEM_JUN2026][LEADS][ABO][PF][LEADS 90D LOOKALIKE 1 A 10%]": "int",
    "[CF][SEM_JUN06][LEADS][CBO][ESCALA INTERESSE MIX #02] — Cópia — Cópia — Cópia": "int",
    "(sem campanha)": "int",
    "[CF][SEM_JUN26][LEADS][CBO][PF][PÚBLICOS LOOKALIKE 1 A 10%]": "int",
    "23889212853": "int",
    "[CF][SEM_JUN2026][TESTE][SPPF]": "int",
    "[CF][SEM_JUN2026][LEADS][ABO][FASE_1] ANTIGOS 16 ao 7_1.0": "int",
    "23898830290": "int",
    "[CF][SEM_JUN2026][LEADS][ABO][FASE_1] Criativos 1 a 5": "int",
    "[CF][SEM_JUN2026][LEADS][ABO][FASE_2]": "int",
    "grupos": "int",
    "descricao": "int",
    "perfil": "int",
    "[CF][SEM_JUN2026][ABO][TESTE_PUBLICO][FINANCAS_LUXO] [RJ/BSB/SP] — Cópia": "int",
    "[CF][SEM_JUN2026][LEADS][ABO][FASE_1] Estáticos 1 ao 15": "int",
    "#VALUE!": "int",
    "23920048690": "int"
   },
   "publico": {
    "Semelhante (BR, 7%) - Combo_Sessoes_Viabilidade": "int",
    "00 - Lookalike 1% dos seminários — Cópia": "int",
    "Semelhante (1%) - Leads SEMABR 270426": "int",
    "Semelhante (BR, 8%) - [VÍDEO][SEM_AGOSTO25] - 75% 180D": "int",
    "MIX INTERESSES PREMIUM Financas": "int",
    "Semelhante (BR, 5%) - Combo_Sessoes_Viabilidade": "int",
    "00 - [SPPF] TODOS OS SEMINÁRIOS + [GB] [LEAD] 30D — Cópia": "int",
    "MIX INTERESSES PREMIUM Beleza": "int",
    "Semelhante (BR, 3%) - Combo_Sessoes_Viabilidade": "int",
    "Semelhante (BR, 2%) - Combo_Sessoes_Viabilidade": "int",
    "Lookalike_04%_[VÍDEO][SEM_AGOSTO25] - 75% 180D — Cópia": "int",
    "200745864447": "int",
    "Lookalike_1%_lista_todos_seminarios_lead_ouro — Cópia": "int",
    "V3": "int",
    "Lookalike_8%_lista_todos_seminarios_lead_ouro — Cópia": "int",
    "Semelhante (10%) - [SPPF] TODOS OS SEMINÁRIOS 19/08": "int",
    "MIX INTERESSES PREMIUM Financas RJ": "int",
    "{{adset.name}}": "int",
    "Semelhante (4%) - Leads - 90D": "int",
    "Relógios_lead_ouro — Cópia": "int",
    "Pratimonio?": "int",
    "(sem público)": "int",
    "Lookalike_9%_lista_todos_seminarios_lead_ouro — Cópia": "int",
    "200745863887": "int",
    "Lookalike_08%_[VÍDEO][SEM_AGOSTO25] - 75% 180D — Cópia": "int",
    "Semelhante (10%) - Leads - 90": "int",
    "00 - [SPPF] TODOS OS SEMINÁRIOS + [GB] [LEAD] 30D": "int",
    "00 - Lookalike 1% dos seminários": "int",
    "196527787386": "int",
    "Semelhante (9%) - Leads - 90": "int"
   },
   "pagina": {
    "ak1/": "int",
    "cm3/": "int"
   }
  },
  "survey_profile": {
   "utm_source": {
    "FB": "int",
    "google": "int",
    "GoogleAds": "int",
    "(direto)": "int",
    "fb": "int",
    "youtube": "int",
    "ig": "int"
   },
   "campanha": {
    "[CF][SEM_JUN2026][ABO][LEADS][LAL_COMBO_SV]": "int",
    "[CF][SEM_JUN2026][LEADS][CBO][MIX DE PÚBLICOS]": "int",
    "[CF][SEM_JUN26][LEADS][CBO][PF][PÚBLICOS LOOKALIKE 1 A 10%]": "int",
    "[SEM_JUN2026][LEADS][BM2][LAL]": "int",
    "MIX_INTERESSES": "int",
    "[SEM_JUN2026][LEADS][BM2]": "int",
    "frio": "int",
    "23889213108": "int",
    "[CF][SEM_JUN2026][ABO][LEADS][FINANCAS][TESTE_PAGINAS][SP-BSB]": "int",
    "CBO_MIX_LEADS": "int",
    "23889212853": "int",
    "CBO_MIX_LEADS_SEM_JUN2026": "int",
    "[GS][SEM_JUN2026][ABO][LEADS][#02 (BEST?)]": "int",
    "23898830290": "int",
    "23898830284": "int",
    "(sem campanha)": "int",
    "RJ_CBO_MIX_LEADS_SEM_JUN2026_RJ": "int",
    "[CF][SEM_JUN2026][LEADS][ABO][PF][LEADS 90D LOOKALIKE 1 A 10%]": "int",
    "[CF][SEM_JUN2026][LEADS][ABO][PF][SPPF LOOKALIKE 1 A 10%]": "int",
    "#VALUE!": "int",
    "{{campaign.name}}": "int",
    "[CF][SEM_JUN2026][ABO][TESTE_PUBLICO][FINANCAS_LUXO] [RJ/BSB/SP] — Cópia": "int",
    "[CF][SEM_JUN06][LEADS][CBO][ESCALA INTERESSE MIX #02] — Cópia — Cópia — Cópia": "int",
    "[CF][SEM_JUN2026][TESTE][SPPF]": "int",
    "[CF][SEM_JUN2026][LEADS][ABO][FASE_1] Criativos 3 - 1.0 a ANTIGO 10": "int",
    "[CF][SEM_JUN2026][LEADS][ABO][FASE_1] ANTIGOS 16 ao 7_1.0": "int",
    "[CF][SEM_JUN2026][LEADS][ABO][FASE_1] Criativos 1 a 5": "int",
    "[CF][SEM_JUN2026][LEADS][ABO][FASE_2]": "int",
    "23920048690": "int",
    "grupos": "int"
   },
   "publico": {
    "Semelhante (BR, 7%) - Combo_Sessoes_Viabilidade": "int",
    "00 - Lookalike 1% dos seminários — Cópia": "int",
    "Lookalike_9%_lista_todos_seminarios_lead_ouro — Cópia": "int",
    "Semelhante (BR, 1%) - Combo_Sessoes_Viabilidade": "int",
    "Lookalike_8%_lista_todos_seminarios_lead_ouro — Cópia": "int",
    "Semelhante (5%) - Leads SEMABR 270426": "int",
    "Semelhante (BR, 2%) - Combo_Sessoes_Viabilidade": "int",
    "Lookalike_6%_lista_todos_seminarios_lead_ouro — Cópia": "int",
    "Semelhante (1%) - Leads SEMABR 270426": "int",
    "Semelhante (BR, 8%) - [VÍDEO][SEM_AGOSTO25] - 75% 180D": "int",
    "MIX INTERESSES PREMIUM Financas": "int",
    "Semelhante (BR, 5%) - [VÍDEO][SEM_AGOSTO25] - 75% 180D — Cópia": "int",
    "Lookalike_10%_lista_todos_seminarios_lead_ouro — Cópia": "int",
    "{adgroupname}": "int",
    "200745864447": "int",
    "Semelhante (BR, 5%) - Combo_Sessoes_Viabilidade": "int",
    "00 - [SPPF] TODOS OS SEMINÁRIOS + [GB] [LEAD] 30D — Cópia": "int",
    "Lookalike_3%_lista_todos_seminarios_lead_ouro — Cópia": "int",
    "MIX INTERESSES PREMIUM Beleza": "int",
    "Semelhante (BR, 10%) - Combo_Sessoes_Viabilidade": "int",
    "Semelhante (BR, 3%) - Combo_Sessoes_Viabilidade": "int",
    "Semelhante (10%) - PageView_central": "int",
    "V2": "int",
    "V1": "int",
    "V3": "int",
    "200745863887": "int",
    "Semelhante (BR, 9%) - Combo_Sessoes_Viabilidade": "int",
    "Semelhante (BR, 8%) - Combo_Sessoes_Viabilidade": "int",
    "Lookalike_5%_lista_ultimo_seminarios — Cópia": "int",
    "Lookalike_05%_[VÍDEO][SEM_AGOSTO25] - 75% 180D — Cópia": "int"
   },
   "criativo": {
    "AD17_VIDEO [ABR2026]": "int",
    "AD10_VIDEO [ABR2026]": "int",
    "AD10": "int",
    "AD17": "int",
    "811118108771": "int",
    "811118108774": "int",
    "811118108636": "int",
    "811118108780": "int",
    "811118108798": "int",
    "811118108789": "int",
    "(sem criativo)": "int",
    "#VALUE!": "int",
    "{{ad.name}}": "int",
    "CRIATIVO_3_1.0_SEMINÁRIO_JUNHO_2026": "int",
    "CRIATIVO_6_1.0_SEMINÁRIO_JUNHO_2026": "int",
    "CRIATIVO_03_SEMINÁRIO_JUNHO_2026": "int",
    "812069939906": "int",
    "CRIATIVO_ANTIGO_16_SEMINÁRIO_JUNHO_2026": "int",
    "CRIATIVO_02_SEMINÁRIO_JUNHO_2026": "int",
    "CRIATIVO_05_SEMINÁRIO_JUNHO_2026": "int",
    "link_in_bio": "int",
    "CRIATIVO_06_SEMINÁRIO_CAIXINHA_JUNHO_2026": "int",
    "CRIATIVO_06_SEMINÁRIO_JUNHO_2026": "int",
    "812069939909": "int",
    "812069939924": "int",
    "AD02_VIDEO_MV_ABR2026": "int",
    "CRIATIVO_02_SEMINÁRIO_SEM_BLOCO_HERANCA_V02_STORYS": "int"
   },
   "pagina": {
    "ak1/": "int",
    "cm3/": "int",
    "bl2/": "int"
   }
  },
  "criativo_stats": {
   "AD16_VIDEO [ABR2026]": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "AD17_VIDEO [ABR2026]": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "AD10_VIDEO [ABR2026]": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "#VALUE!": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "AD10": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "AD17": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "811118108804": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "811118108771": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "811118108774": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "811118108636": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "811118108639": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "811118108789": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "811118108783": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "{{ad.name}}": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "811118108807": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "811118108801": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "link_in_bio": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "811118108780": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "811118108798": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "811118108762": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "811118108810": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "811118108792": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "CRIATIVO_01_SEMINÁRIO_JUNHO_2026": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "CRIATIVO_04_SEMINÁRIO_JUNHO_2026": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "CRIATIVO_06_SEMINÁRIO_JUNHO_2026": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "CRIATIVO_05_SEMINÁRIO_JUNHO_2026": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "CRIATIVO_ANTIGO_16_SEMINÁRIO_JUNHO_2026": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "CRIATIVO_02_SEMINÁRIO_JUNHO_2026": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "CRIATIVO_3_1.0_SEMINÁRIO_JUNHO_2026": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "CRIATIVO_6_1.0_SEMINÁRIO_JUNHO_2026": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   }
  },
  "conjunto_stats": {
   "Semelhante (BR, 1%) - Combo_Sessoes_Viabilidade": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "00 - Lookalike 1% dos seminários — Cópia": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "Semelhante (BR, 2%) - Combo_Sessoes_Viabilidade": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "Lookalike_10%_lista_todos_seminarios_lead_ouro — Cópia": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "Semelhante (BR, 4%) - Combo_Sessoes_Viabilidade": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "Lookalike_9%_lista_todos_seminarios_lead_ouro — Cópia": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "Semelhante (BR, 10%) - Combo_Sessoes_Viabilidade — Cópia": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "Semelhante (BR, 9%) - Combo_Sessoes_Viabilidade": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "Semelhante (BR, 5%) - Combo_Sessoes_Viabilidade": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "Lookalike_6%_lista_todos_seminarios_lead_ouro — Cópia": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "Semelhante (BR, 7%) - Combo_Sessoes_Viabilidade": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "Lookalike_3%_lista_todos_seminarios_lead_ouro — Cópia": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "Semelhante (BR, 6%) - Combo_Sessoes_Viabilidade": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "#VALUE!": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "00 - Envolvimento total 180D — Cópia": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "Lookalike_8%_lista_todos_seminarios_lead_ouro — Cópia": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "Semelhante (BR, 5%) - [VÍDEO][SEM_AGOSTO25] - 75% 180D — Cópia": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "Semelhante (10%) - PageView_central": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "Semelhante (BR, 8%) - [VÍDEO][SEM_AGOSTO25] - 75% 180D": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "Semelhante (BR, 8%) - Combo_Sessoes_Viabilidade": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "Semelhante (BR, 5%) - [LISTA] - LEADS SEM_FORAM AO CHECKOUT — Cópia": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "Semelhante (5%) - PageView_central": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "Semelhante (BR, 3%) - Combo_Sessoes_Viabilidade": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "Semelhante (5%) - Leads SEMABR 270426": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "Semelhante (1%) - PageView_central": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "Semelhante (1%) - Leads SEMABR 270426": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "INTERESSES PREMIUM 01": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "MIX INTERESSES PREMIUM Financas": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "MIX INTERESSES PREMIUM Beleza": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "Semelhante (BR, 10%) - Combo_Sessoes_Viabilidade": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   }
  },
  "campanha_stats": {
   "[CF][SEM_JUN2026][ABO][LEADS][LAL_COMBO_SV]": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "[CF][SEM_JUN2026][LEADS][CBO][MIX DE PÚBLICOS]": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "[CF][SEM_JUN26][LEADS][CBO][PF][PÚBLICOS LOOKALIKE 1 A 10%]": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "#VALUE!": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "[SEM_JUN2026][LEADS][BM2][LAL]": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "[SEM_JUN2026][LEADS][BM2]": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "MIX_INTERESSES": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "frio": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "23889213108": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "23889212853": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "23898830284": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "23898830290": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "{{campaign.name}}": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "[CF][SEM_JUN2026][ABO][LEADS][FINANCAS][TESTE_PAGINAS][SP-BSB]": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "CBO_MIX_LEADS_SEM_JUN2026": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "CBO_MIX_LEADS": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "perfil": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "[GS][SEM_JUN2026][ABO][LEADS][#02 (BEST?)]": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "[CF][SEM_JUN2026][ABO][LEADS][PQ][ENVOLVIMENTO IG 30D]": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "[CF][SEM_JUN2026][ABO][LEADS][LAL_MQL_SETEMBRO]": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "[GS][SEM_ABR2026][LEADS][CBO][ESCALA INTERESSE MIX #02] — Cópia": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "[CF][SEM_JUN2026][TESTE][SPPF]": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "[CF][SEM_JUN06][LEADS][CBO][ESCALA INTERESSE MIX #02] — Cópia": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "descricao": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "RJ_CBO_MIX_LEADS_SEM_JUN2026_RJ": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "[CF][SEM_JUN06][LEADS][CBO][ESCALA INTERESSE MIX #02] — Cópia — Cópia": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "[CF][SEM_JUN2026][ABO][TESTE_PUBLICO][FINANCAS_LUXO] [RJ/BSB/SP] — Cópia": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "[CF][SEM_JUN2026][LEADS][ABO[TESTE DE CRIATIVOS] 1 a 5": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "[CF][SEM_JUN06][LEADS][CBO][ESCALA INTERESSE MIX #02] — Cópia — Cópia — Cópia": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   },
   "[CF][SEM_JUN2026][LEADS][ABO][PF][LEADS 90D LOOKALIKE 1 A 10%]": {
    "leads": "int",
    "surveys": "int",
    "mqls": "int"
   }
  },
  "lead_profile": {
   "ddd": {
    "21": "int",
    "11": "int",
    "22": "int",
    "19": "int",
    "24": "int",
    "61": "int",
    "51": "int",
    "55": "int",
    "31": "int",
    "41": "int",
    "12": "int",
    "16": "int",
    "71": "int",
    "14": "int",
    "85": "int",
    "81": "int",
    "47": "int",
    "13": "int",
    "27": "int",
    "15": "int",
    "35": "int",
    "48": "int",
    "54": "int",
    "18": "int",
    "32": "int",
    "92": "int",
    "17": "int",
    "43": "int",
    "62": "int",
    "91": "int"
   },
   "utm_source": {
    "FB": "int",
    "GoogleAds": "int",
    "(direto)": "int",
    "ig": "int",
    "fb": "int",
    "youtube": "int",
    "google": "int"
   },
   "criativo": {
    "AD16_VIDEO [ABR2026]": "int",
    "AD17_VIDEO [ABR2026]": "int",
    "AD10_VIDEO [ABR2026]": "int",
    "#VALUE!": "int",
    "AD10": "int",
    "AD17": "int",
    "(sem criativo)": "int",
    "811118108804": "int",
    "811118108771": "int",
    "811118108774": "int",
    "811118108636": "int",
    "811118108639": "int",
    "811118108789": "int",
    "811118108783": "int",
    "{{ad.name}}": "int",
    "811118108807": "int",
    "811118108801": "int",
    "link_in_bio": "int",
    "811118108780": "int",
    "811118108798": "int",
    "811118108762": "int",
    "811118108810": "int",
    "811118108792": "int",
    "CRIATIVO_01_SEMINÁRIO_JUNHO_2026": "int",
    "CRIATIVO_04_SEMINÁRIO_JUNHO_2026": "int",
    "CRIATIVO_06_SEMINÁRIO_JUNHO_2026": "int",
    "CRIATIVO_05_SEMINÁRIO_JUNHO_2026": "int",
    "CRIATIVO_ANTIGO_16_SEMINÁRIO_JUNHO_2026": "int",
    "CRIATIVO_02_SEMINÁRIO_JUNHO_2026": "int",
    "CRIATIVO_3_1.0_SEMINÁRIO_JUNHO_2026": "int"
   },
   "pagina": {
    "ak1/": "int",
    "bl2/": "int",
    "cm3/": "int",
    "dn4/": "int"
   }
  },
  "fetchedAt": "str"
 },
 "sem-quiz-jun2026": {
  "_cacheKey": "str",
  "quiz_count": "int",
  "quiz_by_day": [
   {
    "date": "str",
    "count": "int"
   }
  ],
  "quiz_leads": [
   {
    "date": "str",
    "data_hora": "str",
    "email": "str",
    "estado": "str",
    "renda": "str",
    "patrimonio": "str",
    "interesse": "str",
    "diagnostico": "str"
   }
  ]
 },
 "sem-trafego-jul2026": {
  "_cacheKey": "str",
  "from": "str",
  "to": "str",
  "totals": {
   "spend": "int",
   "impressions": "int",
   "clicks": "int",
   "leads": "int",
   "cpm": "null",
   "cpc": "null",
   "ctr": "null",
   "cpl": "null",
   "spend_fb": "int",
   "impressions_fb": "int",
   "clicks_fb": "int",
   "leads_fb": "int",
   "cpm_fb": "null",
   "cpc_fb": "null",
   "ctr_fb": "null",
   "cpl_fb": "null",
   "reach": "int",
   "video_3s": "int",
   "video_75": "int",
   "page_views": "int",
   "connect_rate": "null",
   "spend_gg": "int",
   "impressions_gg": "int",
   "clicks_gg": "int",
   "leads_gg": "int",
   "cpm_gg": "null",
   "cpc_gg": "null",
   "ctr_gg": "null",
   "cpl_gg": "null",
   "leads_spend_fb": "int"
  },
  "byDay": [],
  "criativos": [],
  "criativos_gg": [],
  "fetchedAt": "str"
 },
 "sem-trafego-jun2026": {
  "_cacheKey": "str",
  "from": "str",
  "to": "str",
  "totals": {
   "spend": "float",
   "impressions": "int",
   "clicks": "int",
   "leads": "int",
   "cpm": "float",
   "cpc": "float",
   "ctr": "float",
   "cpl": "float",
   "spend_fb": "float",
   "impressions_fb": "int",
   "clicks_fb": "int",
   "leads_fb": "int",
   "cpm_fb": "float",
   "cpc_fb": "float",
   "ctr_fb": "float",
   "cpl_fb": "float",
   "reach": "int",
   "video_3s": "int",
   "video_75": "int",
   "page_views": "int",
   "connect_rate": "float",
   "spend_gg": "float",
   "impressions_gg": "int",
   "clicks_gg": "int",
   "leads_gg": "int",
   "cpm_gg": "float",
   "cpc_gg": "float",
   "ctr_gg": "float",
   "cpl_gg": "float",
   "leads_spend_fb": "float"
  },
  "byDay": [
   {
    "date": "str",
    "spend": "float",
    "impressions": "int",
    "clicks": "int",
    "leads": "int",
    "cpm": "float",
    "cpc": "float",
    "ctr": "float",
    "cpl": "float",
    "spend_fb": "float",
    "impressions_fb": "int",
    "clicks_fb": "int",
    "leads_fb": "int",
    "cpm_fb": "float",
    "cpc_fb": "float",
    "ctr_fb": "float",
    "cpl_fb": "float",
    "reach": "int",
    "video_3s": "int",
    "video_75": "int",
    "page_views": "int",
    "connect_rate": "int",
    "leads_connect_rate_day": "int",
    "leads_conv_captura_day": "float",
    "leads_spend_day": "float",
    "leads_cpm_day": "float",
    "leads_ctr_day": "float",
    "leads_cpc_day": "float",
    "leads_cpl_fb_day": "float",
    "leads_cpl_day": "float"
   }
  ],
  "criativos": [
   {
    "ad_id": "str",
    "ad_name": "str",
    "campaign_name": "str",
    "ad_group_name": "str",
    "active": "bool",
    "thumb_url": "str",
    "preview_link": "str",
    "data_veiculacao": "str",
    "spend": "float",
    "leads": "int",
    "clicks": "int",
    "impressions": "int",
    "video_3s": "int",
    "video_75": "int",
    "cpl": "float",
    "cpm": "float",
    "cpc": "float",
    "ctr": "float",
    "hook_rate": "float",
    "hold_rate": "float",
    "body_rate": "float"
   }
  ],
  "criativos_gg": [
   {
    "ad_id": "str",
    "ad_name": "str",
    "campaign_name": "str",
    "ad_group_name": "str",
    "spend": "float",
    "leads": "int",
    "clicks": "int",
    "impressions": "int",
    "cpl": "float",
    "cpm": "float",
    "cpc": "float",
    "ctr": "float"
   }
  ],
  "fetchedAt": "str"
 },
 "sem-trafego": {
  "_cacheKey": "str",
  "from": "str",
  "to": "str",
  "totals": {
   "spend": "float",
   "impressions": "int",
   "clicks": "int",
   "leads": "int",
   "cpm": "float",
   "cpc": "float",
   "ctr": "float",
   "cpl": "float",
   "spend_fb": "float",
   "impressions_fb": "int",
   "clicks_fb": "int",
   "leads_fb": "int",
   "cpm_fb": "float",
   "cpc_fb": "float",
   "ctr_fb": "float",
   "cpl_fb": "float",
   "reach": "int",
   "video_3s": "int",
   "video_75": "int",
   "page_views": "int",
   "connect_rate": "float",
   "spend_gg": "float",
   "impressions_gg": "int",
   "clicks_gg": "int",
   "leads_gg": "int",
   "cpm_gg": "float",
   "cpc_gg": "float",
   "ctr_gg": "float",
   "cpl_gg": "float",
   "leads_spend_fb": "float"
  },
  "byDay": [
   {
    "date": "str",
    "spend": "float",
    "impressions": "int",
    "clicks": "int",
    "leads": "int",
    "cpm": "float",
    "cpc": "float",
    "ctr": "float",
    "cpl": "float",
    "spend_fb": "float",
    "impressions_fb": "int",
    "clicks_fb": "int",
    "leads_fb": "int",
    "cpm_fb": "float",
    "cpc_fb": "float",
    "ctr_fb": "float",
    "cpl_fb": "float",
    "reach": "int",
    "video_3s": "int",
    "video_75": "int",
    "page_views": "int",
    "connect_rate": "int",
    "leads_connect_rate_day": "int",
    "leads_conv_captura_day": "float",
    "leads_spend_day": "float",
    "leads_cpm_day": "float",
    "leads_ctr_day": "float",
    "leads_cpc_day": "float",
    "leads_cpl_fb_day": "float",
    "leads_cpl_day": "float"
   }
  ],
  "criativos": [
   {
    "ad_id": "str",
    "ad_name": "str",
    "campaign_name": "str",
    "ad_group_name": "str",
    "active": "bool",
    "thumb_url": "str",
    "preview_link": "str",
    "data_veiculacao": "str",
    "spend": "float",
    "leads": "int",
    "clicks": "int",
    "impressions": "int",
    "video_3s": "int",
    "video_75": "int",
    "cpl": "float",
    "cpm": "float",
    "cpc": "float",
    "ctr": "float",
    "hook_rate": "float",
    "hold_rate": "float",
    "body_rate": "float"
   }
  ],
  "criativos_gg": [
   {
    "ad_id": "str",
    "ad_name": "str",
    "campaign_name": "str",
    "ad_group_name": "str",
    "spend": "float",
    "leads": "int",
    "clicks": "int",
    "impressions": "int",
    "cpl": "float",
    "cpm": "float",
    "cpc": "float",
    "ctr": "float"
   }
  ],
  "fetchedAt": "str"
 }
}


/* ===== demo/formas-extra.js ===== */
// =====================================================================
// Formas escritas à mão dos endpoints que não tinham cache local.
//
// A extração automática do PHP devolve lista plana de chaves e perde o
// aninhamento, e é justamente o aninhamento que o front lê (d.total.spend,
// d.meta.ctr, d.byDay[]). Então estes vão descritos na mão.
//
// Só ESTRUTURA. Nenhum valor real aqui.
// =====================================================================

const DIA_TRAFEGO = {
  date: 'str', spend: 'float', imp: 'int', reach: 'int', clicks: 'int',
  pv: 'int', checkout: 'int', vendas: 'int', faturamento: 'float',
  roas: 'float', cac: 'float', conv_pagina: 'float', cpl: 'float', cpm: 'float', ctr: 'float',
}

const BLOCO_MIDIA = {
  spend: 'float', impressions: 'int', reach: 'int', frequency: 'float',
  clicks: 'int', ctr: 'float', cpm: 'float', cpc: 'float',
  page_views: 'int', checkout_init: 'int', connect_rate: 'float',
  tx_conv_pagina: 'float', checkout_conv: 'float', vendas: 'int', cac_fb: 'float', cac: 'float',
}

const LINHA_CRIATIVO = {
  ad_name: 'str', ad_id: 'str', campanha: 'str', adset_name: 'str',
  spend: 'float', impressions: 'int', clicks: 'int', ctr: 'float', cpm: 'float',
  leads: 'int', vendas: 'int', cpl: 'float', cac: 'float',
  preview_link: 'str', thumb: 'null', hook: 'float', hold: 'float', body: 'float',
}

const LINHA_PAGINA = {
  slug: 'str', url: 'str', spend: 'float', page_views: 'int', clicks: 'int',
  leads: 'int', connect_rate: 'float', conv_rate: 'float', cpl: 'float',
}

const LINHA_DISPARO = {
  data: 'str', canal: 'str', nome: 'str', segmento: 'str',
  base: 'int', enviados: 'int', entregues: 'int', lidos: 'int', cliques: 'int',
  taxa_entrega: 'float', taxa_abertura: 'float', taxa_clique: 'float', custo: 'float',
}

// Remendos: chaves que o front lê mas que não apareceram na resposta
// capturada (ficaram ausentes naquele momento). Entram por cima da forma
// do cache, sem substituí-la.
const REMENDOS = {
  'sem-trafego': {
    totals: {
      leads_spend: 'float', leads_impressions: 'int', leads_clicks: 'int',
      leads_cpm: 'float', leads_ctr: 'float', leads_cpc: 'float', leads_cpl: 'float',
      leads_page_views: 'int', leads_connect_rate: 'float',
      leads_impressions_fb: 'int', leads_clicks_fb: 'int',
      leads_cpm_fb: 'float', leads_ctr_fb: 'float', leads_cpc_fb: 'float', leads_cpl_fb: 'float',
      leads_spend_gg: 'float', leads_impressions_gg: 'int', leads_clicks_gg: 'int',
      leads_cpm_gg: 'float', leads_ctr_gg: 'float', leads_cpc_gg: 'float',
      fb_by_type: {
        captacao: 'float', remarketing: 'float', aquecimento: 'float',
        lembrete: 'float', distribuicao: 'float',
      },
    },
  },
}
const FORMAS_EXTRA = {
  // ---- Desafio Vértice (evento online de venda de ingresso) ----
  'visao-geral': {
    edition: 'str',
    period: { start: 'str', end: 'str' },
    page_source: 'str',
    benchmark: { tx_conv_pagina: 'float', checkout_conv: 'float', cac: 'float', roas: 'float' },
    total: { spend: 'float', clicks: 'int', ctr: 'float', cpm: 'float', cpc: 'float', impressions: 'int' },
    meta: BLOCO_MIDIA,
    google: { spend: 'float', clicks: 'int', cpm: 'float', cpc: 'float', ctr: 'float', conv: 'int', cac: 'float', impressions: 'int' },
    google_byDay: [{ date: 'str', spend: 'float', clicks: 'int', conv: 'int' }],
    vendas: 'int',
    grupo: 'int',
    pesquisa: 'int',
    faturamento: 'float',
    roas: 'float',
    pav: { vendas: 'int', faturamento: 'float', ticket_medio: 'float' },
    byDay: [DIA_TRAFEGO],
    pav_lotes_nao_mapeados: [],
  },

  evento: {
    total_participantes: 'int', total_inscritos: 'int', comparecimento: 'float',
    por_dia: [{ dia: 'str', participantes: 'int', pico: 'int', comparecimento: 'float' }],
    por_tipo: { Geral: 'int', Prioritário: 'int', Executivo: 'int' },
    por_turma: { Essencial: 'int', Avançado: 'int', Mestre: 'int', Sênior: 'int' },
    pesquisa: { respostas: 'int', taxa: 'float' },
  },

  pitch: {
    total: 'int', presentes: 'int', pico: 'int', vendas: 'int', conversao: 'float',
    serie: [{ hora: 'str', audiencia: 'int', variacao: 'float' }],
  },

  ga4: {
    periodo: { de: 'str', ate: 'str' },
    totals: { sessions: 'int', users: 'int', engaged: 'int', conversions: 'int', taxa: 'float' },
    por_pagina: [{ slug: 'str', sessions: 'int', users: 'int', conversions: 'int', taxa: 'float' }],
    por_origem: [{ origem: 'str', sessions: 'int', users: 'int', conversions: 'int' }],
  },

  distribuicao: {
    total: 'int',
    por_estado: { SP: 'int', RJ: 'int', MG: 'int', PR: 'int', RS: 'int', SC: 'int', BA: 'int', GO: 'int', DF: 'int', PE: 'int' },
    por_faixa: { 'Até 29': 'int', '30 a 39': 'int', '40 a 49': 'int', '50 ou mais': 'int' },
    por_genero: { Feminino: 'int', Masculino: 'int' },
  },

  'ht-acao-base': {
    total: 'int', enviados: 'int', abertos: 'int', cliques: 'int', vendas: 'int',
    faturamento: 'float', taxa_abertura: 'float', taxa_clique: 'float', roi: 'float',
    por_lote: [{ lote: 'str', base: 'int', enviados: 'int', vendas: 'int', faturamento: 'float' }],
  },

  'redes-sociais': {
    youtube: { inscritos: 'int', views: 'int', watch_hours: 'float', videos: [{ id: 'str', titulo: 'str', views: 'int', likes: 'int', comentarios: 'int' }] },
    instagram: { seguidores: 'int', alcance: 'int', interacoes: 'int' },
  },

  'live-leads': { total: 'int', por_dia: [{ data: 'str', leads: 'int', acumulado: 'int' }], por_origem: [{ origem: 'str', leads: 'int' }] },
  'live-disparos': { total: 'int', canais: [{ canal: 'str', enviados: 'int', entregues: 'int', cliques: 'int' }], itens: [LINHA_DISPARO] },

  'cnhf-leads': { total: 'int', por_dia: [{ data: 'str', leads: 'int' }] },
  clinica: { vendas: 'int', faturamento: 'float', ticket_medio: 'float', participantes: 'int', por_turma: { Essencial: 'int', Avançado: 'int', Mestre: 'int' } },
  'clinica-cred': { total: 'int', credenciados: 'int', taxa: 'float', por_dia: [{ dia: 'str', credenciados: 'int' }] },
  'encontro-dv': { total: 'int', vendas: 'int', faturamento: 'float', por_dia: [{ dia: 'str', vendas: 'int', faturamento: 'float' }] },

  // ---- Seminário Vértice (captação) ----
  'sem-pages': {
    from: 'str', to: 'str', captacao_only: 'bool',
    totals: { spend: 'float', page_views: 'int', clicks: 'int', leads: 'int', page_count: 'int', connect_rate: 'float', conv_rate: 'float', cpl: 'float' },
    pages: [LINHA_PAGINA],
    by_campaign: [{ campaign: 'str', spend: 'float', clicks: 'int', leads: 'int', cpl: 'float' }],
    by_adset: [{ adset: 'str', spend: 'float', clicks: 'int', leads: 'int', cpl: 'float' }],
    by_creative: [LINHA_CRIATIVO],
    rows: [LINHA_PAGINA],
  },

  'sem-sv': { vendas: 'int', cancelados: 'int', faturamento: 'float', ticket_medio: 'float', conversao: 'float' },
  'sem-sv-historico': { edition: 'str', dates: ['str'], matrix: [{ label: 'str', valores: ['int'] }] },
  'sem-daily': { edition: 'str', dim: 'str', dias: [{ date: 'str', spend: 'float', leads: 'int', cpl: 'float', mql: 'int', pct_mql: 'float' }], itens: [LINHA_CRIATIVO] },
  'sem-disparos': { total: 'int', itens: [LINHA_DISPARO] },
  'sem-grupo-disparos': { total: 'int', entradas: 'int', saidas: 'int', taxa_ingresso: 'float', taxa_evasao: 'float', itens: [LINHA_DISPARO] },
  'sem-api-disparos': { total: 'int', enviados: 'int', entregues: 'int', lidos: 'int', cliques: 'int', custo: 'float', itens: [LINHA_DISPARO] },
  'sem-atm-leads': { total: 'int', por_dia: [{ data: 'str', leads: 'int', acumulado: 'int' }] },
  'sem-atm-disparos': { total: 'int', itens: [LINHA_DISPARO] },
  'atmex-leads': { total: 'int', por_dia: [{ data: 'str', leads: 'int', acumulado: 'int' }] },
  'atmex-disparos': { total: 'int', itens: [LINHA_DISPARO] },

  // ---- Encontro Método Vértice (presencial) ----
  'emv-disparos': { total: 'int', enviados: 'int', entregues: 'int', cliques: 'int', vendas: 'int', itens: [LINHA_DISPARO] },
}


/* ===== demo/gerar.js ===== */
// =====================================================================
// Gerador de dados fictícios dirigido por FORMA.
//
// A ideia: em vez de escrever à mão a resposta de cada um dos endpoints,
// eu descrevo a forma (chaves e tipos) e gero valores plausíveis a partir
// do NOME da chave. `spend` vira dinheiro, `ctr` vira taxa pequena, `data`
// vira data ISO, `nome` vira nome de pessoa inventado.
//
// Nenhum valor real foi copiado. As formas trazem só estrutura, e todo
// rótulo de produto ou turma já foi trocado por equivalente fictício
// antes de virar arquivo (ver formas.js).
// =====================================================================

// PRNG determinístico por chave: a mesma tela mostra sempre o mesmo número.
function rngDe(chave) {
  let h = 2166136261
  for (let i = 0; i < chave.length; i++) h = Math.imul(h ^ chave.charCodeAt(i), 16777619)
  let a = h >>> 0
  return function () {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const NOMES = ['Ana', 'Bruno', 'Carla', 'Daniel', 'Eduarda', 'Felipe', 'Gabriela', 'Henrique', 'Isadora', 'Joana', 'Karina', 'Lucas', 'Mariana', 'Nelson', 'Olívia', 'Paulo', 'Rafael', 'Sabrina', 'Thiago', 'Vinícius', 'Yara', 'Beatriz', 'Caio', 'Débora', 'Elias', 'Fernanda']
const SOBRENOMES = ['Almeida', 'Barbosa', 'Cardoso', 'Duarte', 'Esteves', 'Freitas', 'Gonçalves', 'Jardim', 'Lemos', 'Marinho', 'Nogueira', 'Oliveira', 'Pacheco', 'Ramos', 'Siqueira', 'Tavares', 'Vieira', 'Xavier', 'Zanetti', 'Correia']
const UF = ['SP', 'RJ', 'MG', 'PR', 'RS', 'SC', 'BA', 'GO', 'DF', 'PE', 'CE', 'ES', 'PA', 'MT', 'MS']
const NIVEIS = ['Essencial', 'Avançado', 'Mestre', 'Sênior']
const INGRESSOS = ['Geral', 'Prioritário', 'Executivo']
const CANAIS = ['WhatsApp', 'E-mail', 'SMS', 'Ligação']
const CRIATIVOS = ['DOR', 'PROVA-SOCIAL', 'AUTORIDADE', 'CURIOSIDADE', 'OFERTA', 'BASTIDOR', 'DEPOIMENTO']
const FORMATOS = ['VIDEO', 'CARROSSEL', 'IMAGEM', 'REELS']

const HOJE = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' })
function diaAtras(n) {
  const d = new Date(HOJE + 'T12:00:00')
  d.setDate(d.getDate() - n)
  return d.toLocaleDateString('en-CA')
}

const entre = (r, a, b) => a + r() * (b - a)
const inteiro = (r, a, b) => Math.round(entre(r, a, b))
const escolhe = (r, l) => l[Math.floor(r() * l.length)]
const arred = (v, c = 2) => Math.round(v * 10 ** c) / 10 ** c

// --------------------------------------------------------------------
// Regras por nome de chave. A primeira que casar decide o valor.
// Ordem importa: `cpl` tem que ser testado antes de `l` genérico.
// --------------------------------------------------------------------
const REGRAS = [
  [/^(date|dia|data|day)$/i,            (r, k, i) => diaAtras(25 - (i % 26))],
  [/(_em|_at|ultima_venda|updated)$/i,  (r) => diaAtras(inteiro(r, 0, 6)) + 'T' + String(inteiro(r, 8, 22)).padStart(2, '0') + ':30:00Z'],
  [/^(de|from|start|inicio)$/i,         () => diaAtras(25)],
  [/^(ate|to|end|fim)$/i,               () => HOJE],
  [/^hora$/i,                           (r, k, i) => String(19 + (i % 4)).padStart(2, '0') + ':00'],

  [/^(nome|nome_?cracha|aluno|comprador)$/i, (r) => escolhe(r, NOMES) + ' ' + escolhe(r, SOBRENOMES)],
  [/email/i,                            (r, k, i) => 'contato' + (100 + (i % 800)) + '@exemplo.com'],
  [/(telefone|phone|numero)/i,          (r) => '55' + inteiro(r, 11, 99) + '9' + inteiro(r, 10000000, 99999999)],
  [/^(uf|estado)$/i,                    (r) => escolhe(r, UF)],
  [/^(tipo|ingresso|categoria|lote)$/i, (r) => escolhe(r, INGRESSOS)],
  [/^(canal|origem|fonte)$/i,           (r) => escolhe(r, CANAIS)],
  [/^(label|titulo|segmento|slug)$/i,   (r, k, i) => 'Grupo ' + (1 + (i % 6))],
  [/(turma|instrucao|nivel|plano)/i,    (r) => escolhe(r, NIVEIS)],
  [/(ad_?name|criativo|anuncio)/i,      (r, k, i) => `MV_CAP_${String(10 + (i % 40)).padStart(2, '0')}_${escolhe(r, CRIATIVOS)}_${escolhe(r, FORMATOS)}`],
  [/(campanha|campaign|adset|conjunto)/i, (r, k, i) => `MV | CAPTAÇÃO | LOTE 0${1 + (i % 5)}`],
  [/(url|link|permalink|preview)/i,     (r, k, i) => 'https://metodovertice.exemplo.br/p' + (1 + (i % 6))],
  [/(thumb|avatar|imagem|image)/i,      () => null],
  [/^(id|.*_id)$/i,                     (r, k, i) => 'x' + (100000 + (i * 37 % 899999))],

  // dinheiro
  [/(spend|invest|faturamento|receita|custo|valor|ticket|preco|cac|cpl|cpc|cpm|cpa)/i,
    (r, k) => {
      if (/cpl|cpc|cpa/i.test(k)) return arred(entre(r, 6, 34))
      if (/cpm/i.test(k)) return arred(entre(r, 28, 58))
      if (/ticket|preco/i.test(k)) return arred(entre(r, 297, 1997))
      if (/faturamento|receita/i.test(k)) return arred(entre(r, 40000, 320000))
      return arred(entre(r, 900, 14000))
    }],

  // taxas: o front às vezes espera 0..1 e às vezes 0..100
  [/(rate|taxa|conv|pct|percent|roas)/i,
    (r, k) => (/pct|percent|_rate$|taxa_/i.test(k) && !/conv_/i.test(k)
      ? arred(entre(r, 28, 92), 1)
      : arred(entre(r, 0.18, 0.72), 4))],

  // volumes
  [/(impress|reach|alcance|impressoes|video_views)/i, (r) => inteiro(r, 40000, 900000)],
  [/(clicks|cliques|page_?views|pv)/i,          (r) => inteiro(r, 800, 22000)],
  [/(leads|inscritos|participantes|contatos|base|total|qtd|count|quantidade)/i, (r) => inteiro(r, 120, 9000)],
  [/(vendas|ingressos|pedidos|compras)/i,       (r) => inteiro(r, 8, 480)],
]

function valorPara(chave, tipo, r, i) {
  for (const [re, fn] of REGRAS) if (re.test(chave)) {
    const v = fn(r, chave, i)
    // respeita o tipo original: se a forma diz int, não devolve fracionário
    if (tipo === 'int' && typeof v === 'number') return Math.round(v)
    return v
  }
  if (tipo === 'int') return inteiro(r, 3, 640)
  if (tipo === 'float') return arred(entre(r, 1, 340))
  if (tipo === 'bool') return r() > 0.35
  if (tipo === 'null') return null
  if (tipo === 'str') return escolhe(r, NOMES) + ' ' + escolhe(r, SOBRENOMES)
  return null
}

/** Materializa uma forma em dado fictício. `semente` mantém tudo estável. */
function materializar(forma, semente, chave = 'raiz', i = 0) {
  const r = rngDe(semente + '|' + chave + '|' + i)

  if (Array.isArray(forma)) {
    if (!forma.length) return []
    // quantidade plausível por tipo de lista
    const n = /dia|serie|byday|daily|hist/i.test(chave) ? 26 : inteiro(r, 5, 14)
    return Array.from({ length: n }, (_, j) => materializar(forma[0], semente, chave, j))
  }

  if (forma && typeof forma === 'object') {
    const out = {}
    for (const [k, v] of Object.entries(forma)) out[k] = materializar(v, semente, k, i)
    return out
  }

  if (forma === '…') return null
  return valorPara(chave, forma, r, i)
}

// --------------------------------------------------------------------
// Passe de coerência. O gerador sorteia cada campo isolado, então sem
// isto sai CTR de 118% e taxa de ingresso de 276%: números que existem
// no tipo certo mas que ninguém acredita. Aqui as derivadas voltam a ser
// derivadas de verdade, calculadas a partir das grandezas de base.
// --------------------------------------------------------------------
const ESCALA_PCT = /(_rate$|^taxa|^pct|percent|^conv_|^comparecimento$|^conversao$)/i

function coerirNo(o) {
  if (!o || typeof o !== 'object') return o
  if (Array.isArray(o)) { o.forEach(coerirNo); return o }

  for (const v of Object.values(o)) coerirNo(v)

  const n = (k) => (typeof o[k] === 'number' ? o[k] : null)
  const tem = (k) => o[k] != null && typeof o[k] === 'number'
  const gasto = n('spend') ?? n('investimento') ?? n('gasto')
  const imp   = n('impressions') ?? n('impressoes') ?? n('imp')
  const clq   = n('clicks') ?? n('cliques')
  const pv    = n('page_views') ?? n('pv') ?? n('pageviews')
  const lead  = n('leads')
  const vend  = n('vendas')

  const por = (a, b, mult) => (a != null && b) ? Math.round((a / b) * mult * 100) / 100 : null

  // percentuais: o front destes painéis mostra 0..100
  if (tem('ctr') && imp && clq)            o.ctr = Math.min(6.5, por(clq, imp, 100))
  if (tem('cpm') && imp && gasto)          o.cpm = por(gasto, imp, 1000)
  if (tem('cpc') && clq && gasto)          o.cpc = por(gasto, clq, 1)
  if (tem('connect_rate') && clq && pv)    o.connect_rate = Math.min(98, por(pv, clq, 100))
  if (tem('tx_conv_pagina') && pv && lead) o.tx_conv_pagina = Math.min(85, por(lead, pv, 100))
  if (tem('cpl') && lead && gasto)         o.cpl = por(gasto, lead, 1)
  if (tem('cac') && vend && gasto)         o.cac = por(gasto, vend, 1)
  if (tem('roas') && gasto && o.faturamento) o.roas = por(o.faturamento, gasto, 1)
  if (tem('ticket_medio') && vend && o.faturamento) o.ticket_medio = por(o.faturamento, vend, 1)

  // grupo e pesquisa saem DE dentro das vendas: nunca podem passar delas,
  // senão o painel mostra taxa de ingresso de 276%
  if (vend) {
    if (tem('grupo'))    o.grupo    = Math.round(vend * 0.74)
    if (tem('pesquisa')) o.pesquisa = Math.round(vend * 0.53)
  }

  // as variantes por plataforma (_fb, _gg) precisam da mesma coerência,
  // senão o cartão mostra o valor do Google e um travessão no Facebook
  for (const suf of ['_fb', '_gg']) {
    const g = n('spend' + suf), im = n('impressions' + suf), cl = n('clicks' + suf), ld = n('leads' + suf)
    if (o['cpm' + suf] != null && im && g) o['cpm' + suf] = por(g, im, 1000)
    if (o['cpc' + suf] != null && cl && g) o['cpc' + suf] = por(g, cl, 1)
    if (o['ctr' + suf] != null && im && cl) o['ctr' + suf] = Math.min(6.5, por(cl, im, 100))
    if (o['cpl' + suf] != null && ld && g) o['cpl' + suf] = por(g, ld, 1)
  }

  // agregados = soma das plataformas, quando as duas existem
  const somaSuf = (base) => {
    const a = n(base + '_fb'), b = n(base + '_gg')
    return (a != null || b != null) ? (a || 0) + (b || 0) : null
  }
  for (const base of ['spend', 'impressions', 'clicks', 'leads']) {
    const t = somaSuf(base)
    if (t != null && o[base] != null) o[base] = Math.round(t * 100) / 100
  }
  {
    const g = n('spend'), im = n('impressions'), cl = n('clicks'), ld = n('leads')
    if (o.cpm != null && im && g) o.cpm = por(g, im, 1000)
    if (o.cpc != null && cl && g) o.cpc = por(g, cl, 1)
    if (o.ctr != null && im && cl) o.ctr = Math.min(6.5, por(cl, im, 100))
    if (o.cpl != null && ld && g) o.cpl = por(g, ld, 1)
    if (o.connect_rate != null && cl && n('page_views')) o.connect_rate = Math.min(98, por(n('page_views'), cl, 100))
  }

  // a família leads_* é o mesmo funil restrito às campanhas de captação:
  // as derivadas dela precisam sair das bases dela, não das gerais
  for (const suf of ['', '_fb', '_gg']) {
    const g = n('leads_spend' + suf), im = n('leads_impressions' + suf), cl = n('leads_clicks' + suf)
    const ld = n('leads' + suf), pvw = n('leads_page_views' + suf)
    if (o['leads_cpm' + suf] != null && im && g) o['leads_cpm' + suf] = por(g, im, 1000)
    if (o['leads_cpc' + suf] != null && cl && g) o['leads_cpc' + suf] = por(g, cl, 1)
    if (o['leads_ctr' + suf] != null && im && cl) o['leads_ctr' + suf] = Math.min(6.5, por(cl, im, 100))
    if (o['leads_cpl' + suf] != null && ld && g) o['leads_cpl' + suf] = por(g, ld, 1)
    if (o['leads_connect_rate' + suf] != null && cl && pvw) o['leads_connect_rate' + suf] = Math.min(98, por(pvw, cl, 100))
  }

  // qualquer taxa remanescente fica dentro de faixa crível
  for (const [k, v] of Object.entries(o)) {
    if (typeof v !== 'number' || !ESCALA_PCT.test(k)) continue
    if (v > 1 && v <= 100) continue
    o[k] = v > 100 ? Math.round((25 + (v % 60)) * 100) / 100
         : Math.round(v * 100 * 100) / 100
  }
  return o
}

/** Materializa e depois torna as métricas derivadas consistentes. */
function materializarCoerente(forma, semente) {
  return coerirNo(materializar(forma, semente))
}


/* ===== demo/intercept.js ===== */
// =====================================================================
// Modo demonstração do painel: intercepta window.fetch e responde as
// chamadas de API com dado fictício, sem back-end e sem servidor PHP.
//
// Precisa rodar ANTES de qualquer código da página, porque o front dispara
// as primeiras chamadas ainda na montagem. Por isso a tag entra no <head>.
//
// Também neutraliza a autenticação: o painel real chama /whoami.php e
// redireciona para o login quando não há sessão. Aqui devolvemos um
// visitante fixo, então nenhuma credencial é necessária nem existe.
// =====================================================================



// o cache local guardou nomes com sufixo de edição (sem-leads-jun2026) e a
// sigla antiga do encontro. O front pede outro nome: aqui é o de-para.
const APELIDOS = {
  'sem-leads': 'sem-leads-jun2026',
  'sem-quiz': 'sem-quiz-jun2026',
  'sem-disparos-v2': 'sem-disparos-v2-jul2026',
  'sem-disparos': 'sem-disparos-jun2026',
  'sem-trafego-atual': 'sem-trafego-jul2026',
}
function fundir(base, extra) {
  if (!extra) return base
  if (!base) return extra
  const out = { ...base }
  for (const [k, v] of Object.entries(extra)) {
    out[k] = (v && typeof v === 'object' && !Array.isArray(v)) ? fundir(base[k], v) : v
  }
  return out
}

const FORMAS = new Proxy({}, {
  get: (_, k) => {
    const base = FORMAS_EXTRA[k] ?? FORMAS_CACHE[k] ?? FORMAS_CACHE[APELIDOS[k]]
    return REMENDOS[k] ? fundir(base, REMENDOS[k]) : base
  },
  has: (_, k) => !!(FORMAS_EXTRA[k] || FORMAS_CACHE[k] || FORMAS_CACHE[APELIDOS[k]]),
})

const original = window.fetch.bind(window)
const cache = new Map()

// endpoints sem forma capturada respondem vazio no formato que o front
// espera, em vez de estourar. Fica registrado no console: nada silencioso.
const semForma = new Set()

function corpoPara(rota) {
  if (cache.has(rota)) return cache.get(rota)

  let corpo
  if (FORMAS[rota]) {
    corpo = materializarCoerente(FORMAS[rota], rota)
  } else {
    semForma.add(rota)
    corpo = { empty: true, rows: [], dias: [], itens: [], por_dia: [] }
  }
  cache.set(rota, corpo)
  return corpo
}

function json(corpo) {
  return new Response(JSON.stringify(corpo), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  })
}

window.fetch = async function (entrada, opcoes) {
  const url = String(typeof entrada === 'string' ? entrada : entrada?.url ?? '')

  // sessão fictícia: sem isso o painel redireciona para a tela de login
  if (url.includes('/whoami.php')) {
    return json({ ok: true, user: 'visitante', nome: 'Visitante', papel: 'demo', email: 'visitante@exemplo.br' })
  }

  if (!url.includes('/api/')) return original(entrada, opcoes)

  // /api/emv-trafego.php?edition=…  ->  emv-trafego
  const rota = url.split('/api/')[1].split('?')[0].replace(/\.php$/, '')

  // latência simbólica: sem ela o "carregando…" nem chega a aparecer
  await new Promise((r) => setTimeout(r, 60 + Math.random() * 140))
  return json(corpoPara(rota))
}

window.addEventListener('load', () => {
  setTimeout(() => {
    if (semForma.size) {
      console.info('[demo] endpoints ainda sem dado fictício:', [...semForma].sort().join(', '))
    }
  }, 4000)
})

console.info(
  '%c[demonstração]%c dados 100%% fictícios, gerados em tempo de execução. ' +
  'Nenhum valor, nome, marca ou meta corresponde a operação real.',
  'background:#1D3FCC;color:#fff;padding:2px 6px;border-radius:3px;font-weight:700',
  'color:inherit',
)

// --------------------------------------------------------------------
// Cada repositório publica a MESMA demo apontando para um projeto. A
// constante abaixo é reescrita na hora de montar o pacote, e o resto do
// painel continua navegável para quem quiser explorar.
// --------------------------------------------------------------------
const DEMO_PROJETO = "emv"

// Cada repositório é o caso de UM evento. Deixar as abas dos outros no topo
// faz a demo parecer um painel genérico e joga o visitante para dentro de
// projeto que não é o daquele caso. Some com as demais e ativa a certa.
function isolarProjeto() {
  const alvo = document.querySelector(`.tab-btn[data-tab="${DEMO_PROJETO}"]`)
  if (!alvo) return false

  document.querySelectorAll('.tabs-bar .tab-btn').forEach((b) => {
    if (b.dataset.tab !== DEMO_PROJETO) b.remove()
  })
  document.querySelectorAll('.tab-content').forEach((c) => {
    if (c.id !== 'tab-' + DEMO_PROJETO) c.remove()
  })

  alvo.classList.add('active')
  const painel = document.getElementById('tab-' + DEMO_PROJETO)
  if (painel) painel.classList.add('active')
  alvo.click()
  return true
}

window.addEventListener('load', () => {
  if (!DEMO_PROJETO || DEMO_PROJETO.startsWith('__')) return
  // o painel monta as abas de forma assíncrona: tenta até existirem
  let n = 0
  const t = setInterval(() => {
    if (isolarProjeto() || ++n > 50) clearInterval(t)
  }, 100)
})

})();
