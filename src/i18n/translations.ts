export type Lang = 'en' | 'es'

type AlertParams = Record<string, string | number>

interface AlertDef {
  title: string
  body: (p: AlertParams) => string
}

interface LangDef {
  app: {
    title: string
    asOf: string
    dataset: string
    language: string
  }
  ranges: Record<string, string>
  periodLabel: (range: string) => string
  periodChange: string
  sections: {
    focus: { title: string; subtitle: string }
    kpis: { title: string; subtitle: (range: string) => string }
    funnel: { title: string; subtitle: string }
    trends: { title: string; subtitle: string }
  }
  kpis: Record<string, string>
  units: Record<string, string>
  funnel: {
    steps: string[]
    fromPrev: string
  }
  charts: {
    winRate: { title: string; subtitle: string | ((range: string) => string) }
    responseTime: { title: string; subtitle: string }
    staleDeals: { title: string; subtitle: string }
    dailyLeads: { title: string; subtitle: string }
  }
  alerts: {
    allGood: string
  } & Record<string, string | AlertDef>
}

export const translations: Record<Lang, LangDef> = {
  en: {
    app: {
      title: 'Sales Pulse',
      asOf: 'as of',
      dataset: 'Dataset',
      language: 'ES',
    },
    ranges: { '7d': '7d', '30d': '30d', '90d': '90d', all: 'All' },
    periodLabel: (r) => `vs prev ${r}`,
    periodChange: 'period change',
    sections: {
      focus: {
        title: 'Focus Today',
        subtitle: 'Auto-detected signals that need your attention',
      },
      kpis: {
        title: 'Key Metrics',
        subtitle: (r) =>
          `Last ${r === 'all' ? '365 days' : r} — vs previous equivalent period`,
      },
      funnel: {
        title: 'Conversion Funnel',
        subtitle: 'Cumulative totals for the selected period',
      },
      trends: {
        title: 'Trends',
        subtitle: 'Time series for the four key levers',
      },
    },
    kpis: {
      win_rate: 'Win Rate',
      avg_response_time_min: 'Response Time',
      stale_deals: 'Stale Deals',
      deals_won: 'Deals Won',
      leads_created: 'Avg Daily Leads',
      support_avg_resolution_hours: 'Support Resolution',
    },
    units: {
      '%': '%',
      min: 'min',
      deals: 'deals',
      'leads/day': 'leads/day',
      hrs: 'hrs',
    },
    funnel: {
      steps: ['Visits', 'Leads', 'Qualified', 'Deals', 'Won'],
      fromPrev: '% from prev',
    },
    charts: {
      winRate: {
        title: 'Win Rate',
        subtitle: (_range: string) => 'Cumulative from period start · last point = KPI value',
      },
      responseTime: {
        title: 'Response Time',
        subtitle: 'Avg minutes to first contact (7d MA)',
      },
      staleDeals: {
        title: 'Stale Deals',
        subtitle: 'Open deals older than 60 days (end of day)',
      },
      dailyLeads: {
        title: 'Daily Leads',
        subtitle: 'Leads created per day (7d MA)',
      },
    },
    alerts: {
      allGood: 'All metrics look healthy for this period.',
      stale_growing: {
        title: 'Stale deals growing',
        body: (p) =>
          `Pipeline has ${p.growth}% more stale deals in the second half of the period. Review and purge old opportunities.`,
      } as AlertDef,
      stale_improving: {
        title: 'Pipeline cleanup working',
        body: (p) =>
          `Stale deals down ${p.growth}% — pipeline health is improving.`,
      } as AlertDef,
      response_time_growing: {
        title: 'Response time is worsening',
        body: (p) =>
          `Avg first response up ${p.growth}% (${p.from}→${p.to} min). Slow responses hurt lead conversion.`,
      } as AlertDef,
      win_rate_improving: {
        title: 'Win rate accelerating',
        body: (p) =>
          `Win rate up ${p.delta}pp (${p.from}% → ${p.to}%). Identify and replicate what's working.`,
      } as AlertDef,
      win_rate_declining: {
        title: 'Win rate declining',
        body: (p) =>
          `Win rate down ${p.delta}pp (${p.from}% → ${p.to}%). Review lost deal reasons.`,
      } as AlertDef,
      support_spike: {
        title: 'Support spike this week',
        body: (p) =>
          `Ticket volume is ${p.pct}% above period average. Check for product issues or post-deal problems.`,
      } as AlertDef,
      low_qualification: {
        title: 'Low lead qualification rate',
        body: (p) =>
          `Only ${p.rate}% of leads are being qualified. Targeting or ICP criteria may need review.`,
      } as AlertDef,
    },
  },

  es: {
    app: {
      title: 'Sales Pulse',
      asOf: 'al',
      dataset: 'Dataset',
      language: 'EN',
    },
    ranges: { '7d': '7d', '30d': '30d', '90d': '90d', all: 'Todo' },
    periodLabel: (r) => `vs ${r} prev.`,
    periodChange: 'cambio del período',
    sections: {
      focus: {
        title: 'Foco de Hoy',
        subtitle: 'Señales detectadas automáticamente que requieren atención',
      },
      kpis: {
        title: 'Métricas Clave',
        subtitle: (r) =>
          `Últimos ${r === 'all' ? '365 días' : r} — vs período anterior equivalente`,
      },
      funnel: {
        title: 'Embudo de Conversión',
        subtitle: 'Totales acumulados del período seleccionado',
      },
      trends: {
        title: 'Tendencias',
        subtitle: 'Series de tiempo de los cuatro indicadores clave',
      },
    },
    kpis: {
      win_rate: 'Tasa de Cierre',
      avg_response_time_min: 'Tiempo de Respuesta',
      stale_deals: 'Deals Estancados',
      deals_won: 'Deals Ganados',
      leads_created: 'Leads Diarios (prom.)',
      support_avg_resolution_hours: 'Resolución Soporte',
    },
    units: {
      '%': '%',
      min: 'min',
      deals: 'deals',
      'leads/day': 'leads/día',
      hrs: 'hrs',
    },
    funnel: {
      steps: ['Visitas', 'Leads', 'Calificados', 'Deals', 'Ganados'],
      fromPrev: '% del paso prev.',
    },
    charts: {
      winRate: {
        title: 'Tasa de Cierre',
        subtitle: (_range: string) => 'Acumulada desde inicio del período · último punto = KPI',
      },
      responseTime: {
        title: 'Tiempo de Respuesta',
        subtitle: 'Minutos promedio al primer contacto (MA 7d)',
      },
      staleDeals: {
        title: 'Deals Estancados',
        subtitle: 'Deals abiertos hace más de 60 días (fin del día)',
      },
      dailyLeads: {
        title: 'Leads Diarios',
        subtitle: 'Leads creados por día (MA 7d)',
      },
    },
    alerts: {
      allGood: 'Todas las métricas se ven saludables en este período.',
      stale_growing: {
        title: 'Deals estancados en aumento',
        body: (p) =>
          `El pipeline tiene ${p.growth}% más deals estancados en la segunda mitad del período. Revisa y descarta oportunidades antiguas.`,
      } as AlertDef,
      stale_improving: {
        title: 'Limpieza del pipeline funcionando',
        body: (p) =>
          `Los deals estancados bajaron ${p.growth}% — la salud del pipeline está mejorando.`,
      } as AlertDef,
      response_time_growing: {
        title: 'Tiempo de respuesta empeorando',
        body: (p) =>
          `Primer contacto subió ${p.growth}% (${p.from}→${p.to} min). Las respuestas lentas afectan la conversión.`,
      } as AlertDef,
      win_rate_improving: {
        title: 'Tasa de cierre acelerando',
        body: (p) =>
          `Win rate subió ${p.delta}pp (${p.from}% → ${p.to}%). Identifica y replica lo que está funcionando.`,
      } as AlertDef,
      win_rate_declining: {
        title: 'Tasa de cierre cayendo',
        body: (p) =>
          `Win rate bajó ${p.delta}pp (${p.from}% → ${p.to}%). Revisa los motivos de pérdida de deals.`,
      } as AlertDef,
      support_spike: {
        title: 'Pico de soporte esta semana',
        body: (p) =>
          `El volumen de tickets está ${p.pct}% sobre el promedio del período. Verifica si hay problemas de producto.`,
      } as AlertDef,
      low_qualification: {
        title: 'Tasa de calificación baja',
        body: (p) =>
          `Solo el ${p.rate}% de los leads se califican. Revisa los criterios de targeting o ICP.`,
      } as AlertDef,
    },
  },
}

export type Translations = LangDef
export type AlertDefinition = AlertDef
