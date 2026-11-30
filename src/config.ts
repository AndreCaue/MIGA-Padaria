export const business = {
  whatsapp: '', // DDI + DDD + número, somente dígitos.
  instagram: '', // URL completa do perfil oficial.
  email: '',
  faq: [
    { question: 'Com quanto tempo de antecedência devo pedir?', answer: 'O prazo ainda será informado. Confirme a disponibilidade para a data desejada antes de fechar o pedido.' },
    { question: 'Quais são as regiões de entrega?', answer: 'A área de entrega ainda será divulgada. Informe seu bairro ao consultar a disponibilidade.' },
    { question: 'Como conservar os pães?', answer: 'Guarde em embalagem bem fechada, em local fresco e seco. Para consumir aos poucos, congele em fatias e aqueça apenas a porção que for servir.' },
    { question: 'Quais são as formas de pagamento?', answer: 'As formas de pagamento ainda serão divulgadas. Confirme as opções ao combinar a entrega.' },
    { question: 'Vocês fazem encomendas personalizadas?', answer: 'A disponibilidade para encomendas personalizadas será confirmada caso a caso.' },
  ],
}

const image = (name: string) => `${import.meta.env.BASE_URL}images/${name}.webp`

export const photos = {
  hero: image('hero'),
  story: image('story'),
  sensory: image('sensory'),
}

export const products = [
  { id: 'tradicional', name: 'Pão caseiro tradicional', price: 18, description: 'Casca dourada, miolo macio e aquele aroma de casa.', image: image('tradicional') },
  { id: 'chocolate', name: 'Pão de chocolate', price: 26, description: 'Massa macia com chocolate intenso em cada fatia.', image: image('chocolate') },
  { id: 'queijo', name: 'Pão de queijo artesanal', price: 24, description: 'Crocante por fora, macio e cheio de queijo por dentro.', image: image('queijo') },
  { id: 'alho', name: 'Pão de alho e ervas', price: 28, description: 'Alho perfumado e ervas frescas entre camadas douradas.', image: image('alho') },
  { id: 'canela', name: 'Pão de canela', price: 25, description: 'Espirais de canela e açúcar em um miolo delicado.', image: image('canela') },
  { id: 'integral', name: 'Pão integral', price: 22, description: 'Miolo úmido, grãos tostados e sabor encorpado.', image: image('integral') },
] as const

export const process = [
  { title: 'Escolhemos os ingredientes.', image: image('ingredientes') },
  { title: 'Preparamos a massa à mão.', image: image('massa') },
  { title: 'Respeitamos o tempo de descanso.', image: image('descanso') },
  { title: 'Assamos e entregamos.', image: image('forno') },
]

export const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
