import {readers, voices, moments, promises, responses, inkNotes} from './manuscript.js';

export const type = {
  book: {title:'Book cloth',heading:'Fraunces',body:'DM Sans',why:'Rounded serifs keep the headline conversational.'},
  grid: {title:'Blueprint',heading:'Space Grotesk',body:'DM Mono',why:'Square curves and fixed-width details give the page a measured rhythm.'},
  shop: {title:'Signboard',heading:'Barlow Condensed',body:'DM Sans',why:'The sturdy, narrow capitals belong on a workshop sign.'},
  script: {title:'Postcard',heading:'Fraunces',body:'Space Grotesk',why:'The italic strokes bring the movement of a handwritten note.'}
};
// Order is surface, text, action, support, highlight. Only validated pairs carry text.
export const inks = {
  book: {name:'Garden',colors:['#FFF9EC','#192E32','#00675D','#BD432B','#F6B448']},
  grid: {name:'Cobalt',colors:['#FFFFFF','#11151D','#153FE1','#4E5B71','#DCE6FF']},
  shop: {name:'Workshop',colors:['#F6ECCA','#193544','#B43722','#446B7F','#A5C2C7']},
  script: {name:'Lagoon',colors:['#DFF2F0','#163057','#213F86','#923531','#F49574']},
  plum: {name:'Mulberry',colors:['#FFF0EC','#382035','#77254E','#874336','#E7ABBD']}
};
export const roles = ['Paper','Text','Action','Support','Highlight'];
export function contrast(a,b) {
  const lum = hex => hex.slice(1).match(/../g).map(v => parseInt(v,16)/255)
    .map(x => x <= .04045 ? x/12.92 : ((x+.055)/1.055)**2.4)
    .reduce((sum,v,i) => sum + v*[.2126,.7152,.0722][i],0);
  const [dark,light] = [lum(a),lum(b)].sort((x,y)=>x-y);
  return (light+.05)/(dark+.05);
}
export const limits = { name:48, service:72, audience:54 };
const enums = {reader:readers, voice:voices, moment:moments, stock:type, ink:inks, promise:promises};
export function valid(key,value) {
  if (typeof value !== 'string') return false;
  if (Object.hasOwn(limits,key)) return value.trim().length>0 && value.length<=limits[key];
  return Object.hasOwn(enums,key) && Object.hasOwn(enums[key],value);
}
export function validateIdentity(id) {
  if (id.colors.length!==5 || !id.colors.every(c=>/^#[A-F0-9]{6}$/.test(c))) throw Error('Invalid ink');
  if (![1,2,3].every(n=>contrast(id.colors[0],id.colors[n])>=4.5) ||
      contrast(id.colors[1],id.colors[4])<4.5) throw Error('Ink contrast too low');
  if (!Object.values(type).some(t=>t.heading===id.heading && t.body===id.body)) throw Error('Unknown type');
  return id;
}
export const press = {
  generate(a) {
    for (const key of [...Object.keys(limits),...Object.keys(enums)]) {
      if (!valid(key,a[key])) throw Error('Missing or invalid choice: '+key);
    }
    const reader=readers[a.reader],voice=voices[a.voice],stock=type[a.stock],ink=inks[a.ink],last=promises[a.promise];
    return validateIdentity({
      heading:stock.heading,body:stock.body,colors:[...ink.colors],palette:ink.name,
      title:a.service,name:a.name, audience:a.audience, art:a.moment, layout:a.stock,
      link:reader.link,question:reader.question,copy:voice.copy,cta:last.cta,
      notes:[
        'You followed '+reader.need+' to the phone. The “'+reader.link+'” link answers their question. '+responses[a.voice],
        stock.why+' '+inkNotes[a.ink],
        moments[a.moment].reason+' '+last.why
      ]
    });
  }
};
