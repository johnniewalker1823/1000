// Trovate da trova.mjs, controllate da prova.mjs. [rune, x, y, x2, y2] in caselle
export default {
  braciere: [
    [["fuoco",28.5,16.5]],
    [["spingi fuoco",12.5,16.5,30.5,16.5]],
    [["aria raggio",8.5,16.5,30.5,16.5]]],
  buca: [
    [["spingi",11.5,11.5,20.5,11.5]],
    [["aria raggio",8.5,11.5,20.5,11.5]],
    [["acqua raggio",24.2,7]]],
  campanile: [
    [["aria raggio",5.5,17.5,24.5,12.5]],
    [["fuoco",22.5,3.5]],
    [["spingi",23.5,6.5,23.5,14.5]]],
  scaffale: [
    [["acqua",23.5,13.5]],
    [["fuoco",23.5,9.5]],
    [["spingi aria",24,15,24,11]]],
  ruota: [
    [["aria raggio",5.5,17.5,32.5,9.5]],
    [["fuoco",30.5,3.5]],
    [["spingi",32.5,6.5,32.5,16.5]],
    [["acqua",30.5,5.5],["acqua",30.5,5.5]]],
  piastra: [
    [["fuoco",24.5,3.5]],
    [["pietra",26.5,14.5]],
    [["spingi pietra",26,6,26,8.5]],
    [["spingi",13.5,18.5,30.5,18.5],["spingi",18.5,18.5,30.5,18.5]],
    [["spingi aria raggio",12,20.2,17.3,18.7]]],
  stagno: [
    [["togli fuoco grande",23.5,19.5]],
    [["pietra",21.5,8.4,4.8,22]],
    [["spingi",15.5,13.5,24.5,13.5],["spingi",16.5,13.5,24.5,13.5]],
    [["aria",5.2,11.6,20.3,15.7]]],
  grata: [
    [["spingi fuoco",9.5,9.5,24.5,8.5]],
    [["fuoco cerchio",17.5,11.9]],
    [["aria cerchio",7.6,9.1]]],
  gemma: [
    [["fuoco",26.5,13.2,4.5,12.5]],
    [["togli acqua",25,14.5,8,9]],
    [["spingi fuoco",8.5,11.5,23.5,14.5],["spingi fuoco",8.5,11.5,23.5,14.5]]],
  cisterna: [
    [["pietra raggio grande",22,1],["aria grande",25.5,8.5]],
    [["fuoco raggio grande",25.5,8.5,13.7,6.6]],
    [["acqua",20.5,13.5]]],
  cortile: [
    [["pietra",14.5,12.5],["pietra",27.5,15.5]],
    [["fuoco",14.5,11.5],["togli fuoco",27.5,18.5]],
    [["fuoco cerchio",7.7,11.4],["acqua",21.9,16.3],["spingi pietra cerchio grande",18,13.4]]],
  murovecchio: [
    [["rompi pietra",20.5,18.5]],
    [["fuoco",20.5,18.5],["togli fuoco",20.5,18.5]],
    [["pietra",13.2,16.9,15,4.3],["spingi pietra cerchio",9.6,17.5]]],
  pozzo: [
    [["spingi pietra grande",13,19,31.9,4.8]],
    [["attira pietra grande",31.2,7.4]],
    [["attira aria muro grande",18.5,13,6.7,21.1]]],
  gradino: [
    [["pietra",23.9,12.1,36,12],["fuoco cerchio",28,12.5,28.6,11.3]],
    [["pietra raggio",12,20.5,28,14.5],["rompi fuoco cerchio grande",19.5,18,24.5,12.5]],
    [["spingi aria",18,14],["aria raggio grande",28,5]]],
  giardino: [
    [["acqua",21.5,14.5]],
    [["fuoco",21.5,8.5]],
    [["radice",21.5,17.5]]],
  parete: [
    [["pietra grande",20.4,8.4]],
    [["radice raggio grande",7.2,17.2,32,10]],
    [["ferma acqua",21.9,16.4,2.9,7.4],["acqua",28.8,3.3]]],
  fosso: [
    [["togli fuoco pioggia grande",20,16.5],["acqua grande",30,10,28.8,13.9]],
    [["acqua",24.8,9.7,7.5,15],["ferma acqua cerchio",17.9,13.9,31.9,5.2]],
    [["radice raggio grande",17,13.8]]],
  cristallo: [
    [["luce",28.5,6.5]],
    [["spingi luce",12.5,14.5,31.5,5.5]],
    [["fuoco",32.5,8.5]],
    [["specchio luce raggio grande",32,2]],
    [["spingi aria cerchio",17.7,19.5,32,-2]]],
  campanalontana: [
    [["suono",18.5,5.5]],
    [["aria",22,3.9,31.7,19.6]],
    [["pietra raggio",12,20.5,21.1,5.5]]],
  ponterotto: [
    [["radice",16.4,16.7,17.3,4.2]],
    [["togli fuoco cerchio",18.7,17.9,10,10]],
    [["rompi acqua pioggia",18.2,9.3]],
    [["ferma acqua pioggia",18,14.8]],
    [["pietra",10,14]],
    [["attira aria cerchio",10,10,7.5,15]],
    [["specchio acqua",18.6,16,34,14]]],
  cucine: [
    [["spingi fuoco",12.5,16.5,26.5,17.5],["radice",33.5,11.5]],
    [["aria cerchio",8.5,18.5,8.5,18.5],["luce",34,12,19.7,21.2]],
    [["aria cerchio",8.5,18.5,8.5,18.5],["radice grande",34,12,12,11]],
    [["rompi fuoco muro",8.5,18.5,24,15],["radice",37.5,12,33.7,8.7]],
    [["fuoco",30.5,6.5],["fuoco",26.5,17.5]],
    [["aria raggio",7.5,16.5,24.5,16.5],["acqua",33.5,9.5]],
    [["acqua grande",30.1,10.5,37.5,12],["attira fuoco",27.5,18.5]]],
  argano: [
    [["rompi aria muro grande",2.3,3,4.5,10.1]],
    [["pietra pioggia grande",16.5,10.7]],
    [["acqua pioggia",11.9,15.4]],
    [["pietra grande",14,7.1,17.5,5],["attira pietra cerchio grande",17.5,5,20.8,14.4]],
    [["specchio aria",5,16,13,-4],["aria grande",7.5,19,34,14],["aria",5,20.5,8.5,5]],
    [["ferma aria pioggia grande",18,2,37.5,18],["spingi aria raggio",2.5,19,10.2,11.9]],
    [["pietra raggio grande",5,12,24.9,9.8],["spingi pietra grande",17.5,18.5,13,-4]]],
  roveto: [
    [["fuoco pioggia grande",26.2,11,34,6]],
    [["spingi fuoco",11.8,16.2,18.6,10.8]],
    [["rompi fuoco raggio",9.5,15]],
    [["radice raggio grande",21.7,9.3]],
    [["attira aria grande",9.5,15]],
    [["specchio fuoco cerchio",14,14.5,30.9,14.3]],
    [["attira fuoco",18,9]]],
  orologio: [
    [["pietra grande",4.5,12]],
    [["aria grande",8,14.5,10,8.4]],
    [["spingi suono cerchio grande",9.3,15]],
    [["attira radice grande",8,14.5,27.3,19.7]],
    [["fuoco raggio",30,14,11.5,6]],
    [["spingi radice pioggia",3.5,16.9,30,13]],
    [["rompi radice raggio",8,2]]],
  mulino: [
    [["attira aria pioggia",21,9]],
    [["fuoco cerchio",21,12.5,12.3,21.3]],
    [["pietra raggio",17.1,11.9]],
    [["ferma acqua",23,4,29.6,8.4],["acqua raggio",21.1,6,5.3,20.1]]],
  incendio: [
    [["acqua cerchio grande",31.2,10.9,13.4,15.6]],
    [["togli aria grande",27.5,13.5],["luce",14.5,15.5]],
    [["togli fuoco",28.5,13.5],["radice",14.5,18.5]]],
  guardiano: [
    [["fuoco",3.2,14.6],["luce cerchio grande",30.1,15.7]],
    [["attira luce muro",15.9,13.1,36.9,6],["luce cerchio",37.5,6]],
    [["rompi radice cerchio",4.5,12.5,10,6.5],["luce grande",37.5,6,7,15]],
    [["spingi luce",4.5,12.5,2.3,19.9],["radice grande",36.4,8.4,30.5,6],["fuoco raggio",2.7,19.4,10.8,17.4]],
    [["pietra muro",7,5],["luce raggio grande",12.2,15.6]],
    [["aria raggio",4.5,12.5,25.9,5.4]]],
  granaio: [
    [["fuoco pioggia",29.9,13.7,3.1,17.5],["aria cerchio grande",30.5,3,35,-2]],
    [["togli radice cerchio",27.1,18.7],["aria muro",32,16]],
    [["fuoco raggio",33.7,18.9],["pietra raggio grande",37.5,6.2,35,-6]],
    [["radice cerchio grande",26.8,19.3,39.5,3],["rompi aria cerchio grande",30.2,19.1]],
    [["fuoco",28.6,14.1],["acqua pioggia",33.5,10.4,35,-6]]],
  crepaccio: [
    [["radice cerchio grande",23.3,18.9]],
    [["togli fuoco grande",16.5,18.5],["togli fuoco grande",23.5,18.5]],
    [["ferma acqua raggio",5,15,32.5,14],["attira acqua grande",22.9,5.4,24.9,13.7]]],
  cuorebianco: [
    [["luce muro grande",26,2,6,18.5],["fuoco pioggia",34,15,6,11]],
    [["luce",29.5,6,37.6,14.3],["rompi fuoco raggio",9.5,18.5]],
    [["attira fuoco raggio",8.4,6.4,17.5,11.4],["luce",28.2,2.4,23.1,11.6]]],
  cancelli: [
    [["fuoco cerchio grande",12,2],["rompi suono grande",34,8,34,20.5]],
    [["fuoco cerchio grande",12,2],["rompi aria",37.5,8,34,20.5]],
    [["rompi radice pioggia grande",12,17],["spingi aria grande",37.5,8,11.5,17.7]],
    [["suono grande",19.9,5,8.5,6],["attira pietra grande",12,2,19.2,12.2]],
    [["attira pietra cerchio grande",12,20.5],["spingi aria grande",37.5,8,22.9,17.1]],
    [["rompi radice pioggia",12,17],["spingi suono",22.6,9.7]],
    [["spingi pietra grande",12,6,12,6],["suono pioggia",34.1,10.9,33.1,17]],
    [["rompi suono grande",6.3,15.3,7.5,19],["radice cerchio grande",13.6,17.8]],
    [["pietra",8.1,14.9,14.2,3.8],["pietra",37.5,8]]],
  duello: [
    [["luce raggio",12.7,7.3,5,18.8],["togli fuoco pioggia",29.5,18.2]],
    [["luce raggio",15.8,2.4,10.5,6],["acqua cerchio grande",21.7,10.3,5.9,3.5]],
    [["luce muro grande",3.7,8,28.3,17.7],["togli aria",30,18.5,19.7,13.1]]],
  sigillo: [
    [["acqua grande",36,14],["attira pietra cerchio",7.5,7]],
    [["attira pietra cerchio",13,12],["radice",32.5,18]],
    [["radice",35.3,16.4,8.6,18.6],["aria",7.5,7,11,18.9],["aria",26,14,23,14]],
    [["attira pietra cerchio",13,12],["luce",30,14,32.5,18]]],
  diploma: [
    [["suono raggio grande",34,18.5,6.2,6.9],["acqua grande",13,18,5.7,5.2],["fuoco",34,18.5,26.3,20.4]],
    [["aria pioggia",5.2,11.1,10,20.5],["radice pioggia",11.2,6.3],["fuoco pioggia",34,18.5,8,8.5]],
    [["rompi aria pioggia",9.6,3.5],["acqua grande",26.2,6.5,10,14],["fuoco",34,18.5]],
    [["suono raggio grande",34,18.5,6.2,6.9],["radice raggio",32.3,11.3,6.5,17.4],["fuoco grande",37.5,18.5,19.9,14.5]]],
  altare: [
    [["attira pietra cerchio",15.6,6.6],["fuoco pioggia",36,14],["spingi radice grande",12.5,17.2]],
    [["spingi aria",6.5,12,37.1,14.8],["radice grande",27.8,16.4,16,20.5],["luce muro grande",34,16]],
    [["specchio pietra cerchio grande",14,17],["spingi radice muro grande",5,12,18.5,18],["luce grande",36,10,15,20.5]],
    [["pietra",17.5,19.5,8,13.8],["luce",36,10,14,13],["attira pietra",23.7,18.7,36,14]]],
  nevara: [
    [["fuoco cerchio",20.5,3.5]],
    [["luce",26.5,9.5],["radice",9.5,18.5]],
    [["suono",6.5,8.5],["suono",34.5,10.5]],
    [["pietra",14.5,15.5],["pietra",28.5,16.5]]],
  valanga: [
    [["fuoco cerchio",8.5,14.5]],
    [["radice",4.4,14.3],["radice pioggia",18.5,10.7,23,8.5]],
    [["togli acqua cerchio grande",11.7,14.9,15.3,20.3]],
    [["pietra grande",8.5,4.2]]],
  occhio: [
    [["togli aria cerchio",11.5,12.5],["luce",30.7,8.9]],
    [["togli aria grande",8,9],["fuoco cerchio",30.7,8.3]],
    [["acqua",8.5,10.5],["luce",28.5,6.5]],
    [["togli fuoco raggio",8,9],["luce",32.1,7,25.7,14.8]]],
  tesoro: [
    [["fuoco",34.5,17.5],["suono raggio grande",24.5,12.5,30.5,6.5],["fuoco",5.5,6.5]],
    [["fuoco raggio",3.4,7.7,5,6.5],["fuoco grande",37.5,18.5,8.9,18.8],["aria raggio",35.5,4,5,12]],
    [["fuoco raggio",3.4,7.7,5,6.5],["fuoco grande",37.5,18.5,8.9,18.8],["pietra pioggia",32,4,7,16]]],
  casefuoco: [
    [["fuoco grande",10.5,10.5],["togli fuoco grande",22.5,15.5],["togli fuoco grande",30.5,15.5]],
    [["fuoco grande",10.5,10.5],["togli aria grande",22.5,15.5],["togli aria grande",30.5,15.5]],
    [["acqua muro",25.5,14.5]]],
};
