// Option IDs stay stable when the manuscript changes.
export const chapters = [
  ['Set the type', 'A brass bell rings. A newspaper slides out, dated one year from today. Nell taps a blank space on the front page.', '“That’s yours. What name goes over the door, and what do people come to you for?”'],
  ['The dog-eared copy', 'Four copies come tumbling through the mail slot. Different readers have worn out different pages.', '“You’d help them all, I’m sure. Whose doorstep would you most look forward to arriving at?”'],
  ['Answer the telephone', 'The black rotary phone rattles. Nell answers. “Night Press. Yesterday’s regrets, tomorrow’s… Oh. Yes, right here.” She hands you the receiver.', ''],
  ['Hold it to the light', 'She holds the page to the lamp. There’s your customer in the watermark, thirty seconds after you’ve left.', '“You could stay just long enough to see one of these moments. Which one?”'],
  ['Choose the stock', 'Nell wipes her thumb on her apron. Four specimens, the same name on each. “Imagine you found these tucked in a secondhand book.”', '“Which would you slip into your pocket? You can borrow the ink from another.”'],
  ['Spend the last line', 'Clack. Thump. Squeak. CRASH. A column of praise scatters across the floor in loose metal letters. Nell counts what’s left.', '“Room for one line. A year from today, what would you be proudest to hear someone say?”']
];

export const readers = {
  first: {title:'A little pressed flower', note:'“I’ve never done this before. Where do I even start?”', call:'“This might be a stupid question. Could you walk me through how this works?”', link:'First visit', need:'a first-time customer', question:'What happens first?'},
  busy: {title:'A coffee-stained timetable', note:'“I can fit this in on Thursday. Just.”', call:'“I have five minutes before the bus comes. What do you need from me?”', link:'Availability', need:'someone short on time', question:'How soon can we start?'},
  expert: {title:'A meticulous pencil sketch', note:'“Someone who’ll understand why I care about this particular detail.”', call:'“Other people keep telling me to start over. Could we keep the parts that still work?”', link:'Our approach', need:'a careful researcher', question:'What would you keep?'},
  neighbor: {title:'A page in three handwritings', note:'“Call these people. They actually listen.”', call:'“My neighbor wrote down your name. Could you do something a little different for me?”', link:'Local work', need:'someone sent by a friend', question:'Could this work for me, too?'}
};
export const voices = {
  listen: {label:'Listen first', lines:['“Of course. Tell me what brought you here.”','“Tell me what matters most. We’ll start there.”','“Tell me the story behind it. What would you miss?”','“I’d love to hear what you have in mind.”'], copy:'Tell us what matters to you. We’ll take it from there.'},
  method: {label:'Make a plan', lines:['“I’ll take you through it in three steps.”','“Two quick questions and I can give you a timeline.”','“Let’s work out what’s causing trouble before we change a thing.”','“Let’s compare the two situations and plan around the differences.”'], copy:'First we look closely. Then we lay out the options and the next steps.'},
  wit: {label:'Break the ice', lines:['“I asked exactly that on my first day. Want the short version?”','“We can beat that bus. Give me the headline.”','“I’ve got a pair of knees I’d like to keep, too. Let’s take a look.”','“I’d be out of stories if everybody wanted the same thing.”'], copy:'We like a good question. Even the one you nearly didn’t ask.'},
  partner: {label:'Work together', lines:['“We can take the first step together. You set the pace.”','“Let’s pick one thing we can settle before your bus arrives.”','“Let’s see what we can save, then decide on the rest together.”','“We’ll sketch out your version together. You get the final say.”'], copy:'Bring your ideas. We’ll figure out the right fit together.'}
};
export const moments = {
  relief: {title:'A long exhale',note:'Their shoulders settle. One less thing to worry about.',reason:'The long exhale became open space and soft curves.'},
  craft: {title:'A quiet inspection',note:'They lean in, look again and nod. “Now that’s beautifully done.”',reason:'That second look called for crisp edges and precisely spaced lines.'},
  energy: {title:'An unexpected detour',note:'There’s still an hour of daylight. Suddenly they have plans.',reason:'The detour became a rising diagonal and a splash of color.'},
  recognition: {title:'A moment of recognition',note:'“There you are, old friend.” Something they missed is back.',reason:'For that moment of recognition, the little winding road leads home.'}
};
export const promises = {
  cost: {line:'“I knew what it would cost before I said yes.”',cta:'See prices',why:'You spent your last line on honesty about cost, so prices come first.'},
  time: {line:'“They gave me time, even when the place was busy.”',cta:'Start a conversation',why:'You made time for a customer. The first invitation offers a conversation.'},
  detail: {line:'“They caught a detail I hadn’t even mentioned.”',cta:'Explore our work',why:'You chose care in the details. Work samples get the first invitation.'},
  community: {line:'“Half the people on this street know each other because of them.”',cta:'Meet the community',why:'You chose the whole street. Your opening invitation brings people together.'}
};

// The same choice has a consequence in the story as well as in the design.
export const callbacks = {
  listen:'“You gave them time to finish the sentence,” Nell says. “Rarer than you’d think.”',
  method:'“Three minutes ago that sounded impossible,” Nell says. “Now it sounds like a Tuesday.”',
  wit:'Nell puts down the extension. “The first laugh was yours. The second one was theirs.”',
  partner:'“Did you hear that?” Nell asks. “Halfway through, they started saying ‘we.’”'
};
export const inkNotes = {
  book:'Green leads the eye to the first invitation. The warm paper leaves room for a quieter introduction.',
  grid:'A sharp blue calls out the next step against clean white paper.',
  shop:'The red of a painted sign takes the lead. Enamel blue holds the smaller details together.',
  script:'Pale blue carries the page, with a deeper blue for the invitation and coral for a small spark.',
  plum:'Plum letters on pink stock give the page the feel of a personal invitation.'
};
export const responses = {
  listen:'You let them finish their story, so the first sentence gives them the floor.',
  method:'You gave them a plan. The copy spells out what happens next.',
  wit:'You broke the ice with a joke. A little mischief made it into the copy.',
  partner:'You shared the decision. Listen for “we” and “together” in the opening.'
};
