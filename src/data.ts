// The six Bugiri Farms powders. Prices are samples: change them here only.
export type Powder = {
  id: string; name: string; tone: string; soft: string; glow: string
  title: string; line: string; text: string; uses: string[]; price: number
}
export const powders: Powder[] = [
  { id: 'moringa', name: 'Moringa', tone: '#2f4a35', soft: '#e4ead9', glow: '#9cbf6e', title: 'Green from the branch',
    line: 'Young moringa leaves, dried in the shade so they keep their green, then milled fine.',
    text: 'Picked from our moringa trees in the early morning, washed in well water and dried slowly in the shade. Mild, grassy and a little nutty.',
    uses: ['Stir into dal or sambar', 'Blend into a smoothie', 'Mix into chapati dough'], price: 180 },
  { id: 'garlic', name: 'Garlic', tone: '#3a302b', soft: '#ece5da', glow: '#d9c7a6', title: 'The warm heart of the kitchen',
    line: 'Hill garlic, peeled clove by clove, dried and ground to a soft cream powder.',
    text: 'Small hill garlic has more bite than the plains kind. We peel it by hand, slice it, dry it and grind it fine.',
    uses: ['Rub into vegetables before roasting', 'Shake into soups and rasam', 'Make garlic butter in a minute'], price: 220 },
  { id: 'beetroot', name: 'Beetroot', tone: '#6b1f2f', soft: '#f0dfe0', glow: '#d0466a', title: 'Earth-red, naturally sweet',
    line: 'Whole beetroots, sliced and dried until the colour deepens to ruby.',
    text: 'Pulled from the soil, scrubbed, sliced thin and dried. Nothing added: the colour and the sweetness are all beetroot.',
    uses: ['Colour rotis and pasta pink', 'Add to a morning juice', 'Stir into curd for a raita'], price: 160 },
  { id: 'carrot', name: 'Carrot', tone: '#6b2e1e', soft: '#f4e2d3', glow: '#e9803d', title: 'Sweet sunshine, finely milled',
    line: 'Hill carrots, dried slowly with their colour and sweetness held in.',
    text: 'Cool hill nights make carrots sweeter. We slice them, dry them gently and mill them to a bright orange powder.',
    uses: ['Mix into baby food', 'Bake into cakes and muffins', 'Thicken soups and gravies'], price: 150 },
  { id: 'potato', name: 'Potato', tone: '#4d3a2c', soft: '#efe6d8', glow: '#d9b27a', title: 'Soft, plain and useful',
    line: 'Hill potatoes, cooked, dried and ground to a soft, fine flour.',
    text: 'The Nilgiri potato is famous for a reason. Ours are washed, dried and milled into a powder that thickens and binds.',
    uses: ['Thicken soups and stews', 'Bind cutlets and tikkis', 'Make quick mash'], price: 140 },
  { id: 'onion', name: 'Onion', tone: '#55253f', soft: '#eee0e7', glow: '#c06a96', title: 'All the flavour, none of the tears',
    line: 'Red onions, sliced and dried until sweet, then ground fine.',
    text: 'Red onions from the field, peeled, sliced and dried until they turn sweet. A spoon of this does the work of a whole onion.',
    uses: ['Season gravies and curries', 'Shake on popcorn or chips', 'Add to dips and dressings'], price: 150 },
]
const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
export const money = (n: number) => inr.format(n)
