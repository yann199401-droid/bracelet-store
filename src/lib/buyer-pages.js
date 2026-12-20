export const buyers = {
  temples: {
    title: 'Beads and incense holders for temples',
    intro: 'For a group order, start with the way your community counts and the incense it uses. A sample approved by the practice leader gives everyone the same reference.',
    points: [
      ['Agree on the count', 'Record the number of counting beads separately from spacers, markers and the main bead. The pictured 19-bead bracelet is a sizing reference. Check the count and arrangement before ordering for recitation.'],
      ['Plan for different wrists', 'List quantities by wrist circumference. If the count must stay fixed, ask whether a change in bead diameter or cord arrangement can accommodate each size.'],
      ['Check the incense already in use', 'Measure the end of a stick and the space available on the altar. Ask for the insert and tray to be quoted separately so you can reuse existing trays where they fit.'],
    ],
    items: ['red-sandalwood-bracelet-10mm','brass-holder','lotus-tray'],
    brief: 'Please confirm the bead count, cord, marker placement and available wrist sizes. Can we review one sample before agreeing on the group order?',
    topic: 'tray-reach',
  },
  'yoga-studios': {
    title: 'Singing bowls for yoga studios',
    intro: 'Choose a bowl for the way your teachers run a class. One bowl that moves between rooms calls for a different packing list from a set kept at every mat.',
    points: [
      ['For a travelling teacher', 'Ask for the packed weight and outside dimensions with the mallet and cushion. A rim diameter alone cannot tell you whether the bowl will fit your bag.'],
      ['For a shared studio', 'Make a list of rooms in use at the same time. Two teachers running overlapping classes need two available bowls even if the studio has only one programme.'],
      ['Compare the same playing technique', 'Ask whether each sample can be recorded with one strike using the same mallet and microphone position. Listen for the attack and decay. A photo cannot establish pitch.'],
    ],
    items: ['full-moon-bowl','black-gold-bowl','buddha-tone-bowl'],
    brief: 'We teach in two rooms. Please quote two bowls with cushions and mallets and confirm the packed weight of each set. Are comparable sound samples available?',
    topic: 'bowl-shelf',
  },
  'meditation-centers': {
    title: 'Meditation center supplies for group practice',
    intro: 'Separate the objects used by a facilitator from those needed at every seat. This keeps a retreat order tied to the actual schedule and storage space.',
    points: [
      ['Count by session', 'For a retreat with 16 seats and one facilitator, a single opening bell may be enough. A paired listening exercise needs eight bowls if each pair shares one.'],
      ['Set a storage limit', 'Measure the narrowest shelf opening. Include room for fingers, cushions and mallets. Ask for the widest outside diameter as well as the rim size.'],
      ['Keep each set together', 'Request separate lines for bowls, cushions and mallets. For individual practice, confirm bead materials and counting arrangements with the teacher before selecting a strand.'],
    ],
    items: ['buddha-tone-bowl','dark-brown-wood-mala'],
    brief: 'Please quote eight sets for paired practice. List the bowl, mallet and cushion separately and confirm the widest diameter and height of each assembled set.',
    topic: 'bowl-shelf',
  },
  restaurants: {
    title: 'Japanese and Korean lanterns for restaurants',
    intro: 'Plan a row for the entrance before multiplying quantities across branches. The bulk minimum is 200 lanterns and the stated lead time is 15–20 days. Confirm shipping time and destination separately.',
    points: [
      ['Measure the clear opening', 'For four long lanterns in a 160 cm opening, reserve 15 cm at each end and three 10 cm gaps. The remaining 100 cm allows four 25 cm bodies. This is a layout example. Check the fittings on site.'],
      ['Approve the design by location', 'Send the design code and quantity for each branch. Ask whether designs can be combined to meet the minimum. Round lantern dimensions require confirmation by style.'],
      ['Specify the installation', 'Tell us the destination country, power requirements and exposure to weather. Ask about electrical accessories, the fabric, seams and mounting hardware before approving an outdoor display.'],
    ],
    items: ['sushi','ramen-round','korean-lettering'],
    brief: 'We are planning 200 lanterns across four branches. Please confirm the sizes, artwork options, accessories for our destination and separate freight costs for each address.',
    topic: 'restaurant-lanterns',
  },
}

export const studies = {
  'tray-reach': {
    title: 'How far can an incense stick lean over a round tray?',
    intro: 'A centred insert gives the tip half the tray diameter to work with. Moving the insert changes that distance. Measure across the tray, not along the stick.',
    key: 'lotus-tray', audience: 'temples',
    source: 'The lotus tray listing gives three outside diameters. The usable area may be smaller if the rim curves inward.',
    columns: ['Tray diameter','Radius','Margin at 7 cm reach'],
    rows: [['12 cm','6 cm','1 cm beyond'],['14 cm','7 cm','At the edge'],['17 cm','8.5 cm','1.5 cm inside']],
    steps: [
      ['Mark the tip position', 'Place an unlit stick in the insert. Mark the point directly below its tip on a sheet of paper and measure from the hole to the mark. In this example the horizontal distance is 7 cm.'],
      ['Check an off-centre insert', 'On the 17 cm tray, moving the hole 2 cm towards the edge in the direction of the lean reduces the available reach to 6.5 cm. The same tip now projects 5 mm beyond the edge.'],
      ['Record the usable area', 'Repeat the check with your longest stick and measure to the inside of the rim. A geometric margin describes the tip position only. It cannot predict where loose ash will land.'],
    ],
  },
  'bowl-shelf': {
    title: 'How many singing bowls fit on a studio shelf?',
    intro: 'Eight 11 cm rims add up to 88 cm, yet a 90 cm shelf can be too short. A useful storage plan includes the spaces between bowls and room at both ends.',
    key: 'buddha-tone-bowl', audience: 'meditation-centers',
    source: 'The supplier lists rim diameters of 11, 13 and 15.5 cm for Buddha Tone sizes 3, 5 and 6. Confirm the maximum body and cushion widths before ordering.',
    columns: ['Listed rim','Six bowls with gaps','Space left on 90 cm'],
    rows: [['11 cm','80 cm','10 cm'],['13 cm','92 cm','2 cm short'],['15.5 cm','107 cm','17 cm short']],
    steps: [
      ['Set a spacing rule', 'Allow 2 cm at each end and 2 cm between adjacent bowls for this example. Six bowls have five internal gaps. Add 14 cm to six times the width. Eight 11 cm bowls would need 106 cm.'],
      ['Measure the widest part', 'Use the larger of the bowl body and cushion widths. If the cushion is 13 cm across under an 11 cm rim, six places take 92 cm under the same spacing rule.'],
      ['Try the layout before ordering', 'Cut paper circles to the confirmed widths. Place them on the shelf and check depth, door hinges and space to lift a bowl. Keep a separate slot for mallets.'],
    ],
  },
}
