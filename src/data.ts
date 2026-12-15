import type { Doll, CityRequest } from './types'

export const dolls: Doll[] = [
 {id:'d1',name:'Cloe',brand:'Bratz',year:2001,era:'Оригинальная эпоха',series:'First Edition',character:'Cloe',image:'https://images.unsplash.com/photo-1607453998774-d533f65dac99?auto=format&fit=crop&w=700&q=85'},
 {id:'d2',name:'Yasmin',brand:'Bratz',year:2003,era:'Оригинальная эпоха',series:'Formal Funk',character:'Yasmin',image:'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?auto=format&fit=crop&w=700&q=85'},
 {id:'d3',name:'Jade',brand:'Bratz',year:2004,era:'Оригинальная эпоха',series:'Tokyo A Go-Go',character:'Jade',image:'https://images.unsplash.com/photo-1607453998774-d533f65dac99?auto=format&fit=crop&w=700&q=85'},
 {id:'d4',name:'Draculaura',brand:'Monster High',year:2010,era:'G1',series:'Basic',character:'Draculaura',image:'https://images.unsplash.com/photo-1599623560574-39d485900c95?auto=format&fit=crop&w=700&q=85'},
 {id:'d5',name:'Clawdeen Wolf',brand:'Monster High',year:2011,era:'G1',series:'School’s Out',character:'Clawdeen',image:'https://images.unsplash.com/photo-1599623560574-39d485900c95?auto=format&fit=crop&w=700&q=85'},
 {id:'d6',name:'Lagoona Blue',brand:'Monster High',year:2010,era:'G1',series:'Basic',character:'Lagoona',image:'https://images.unsplash.com/photo-1599623560574-39d485900c95?auto=format&fit=crop&w=700&q=85'},
 {id:'d7',name:'Barbie Fashion Model',brand:'Barbie',year:2000,era:'Silkstone',series:'Lingerie',character:'Barbie',image:'https://images.unsplash.com/photo-1607453998774-d533f65dac99?auto=format&fit=crop&w=700&q=85'},
 {id:'d8',name:'My Scene Kennedy',brand:'My Scene',year:2003,era:'Классическая эпоха',series:'Jammin’ in Jamaica',character:'Kennedy',image:'https://images.unsplash.com/photo-1607453998774-d533f65dac99?auto=format&fit=crop&w=700&q=85'},
 {id:'d9',name:'Moxie Girlz Avery',brand:'Moxie Girlz',year:2009,era:'Оригинальная эпоха',series:'Basic',character:'Avery',image:'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?auto=format&fit=crop&w=700&q=85'}
]

export const demoRequests: CityRequest[] = [
 {id:'r1',title:'Ищу Bratz Sasha Formal Funk',description:'В хорошем состоянии, желательно полный комплект. Рассмотрю нюд.',city:'Москва',budget:'до 8 000 ₽',author:'mimi.doll',date:'Сегодня',status:'open'},
 {id:'r2',title:'Помогите выкупить Monster High G1',description:'Ищу несколько кукол из первого поколения. Можно одним лотом.',city:'Санкт-Петербург',budget:'до 12 000 ₽',author:'ghoulfriend',date:'Вчера',status:'open'},
 {id:'r3',title:'Ищу Barbie Silkstone',description:'Интересуют ранние выпуски, готова оперативно оплатить.',city:'Казань',budget:'до 15 000 ₽',author:'plasticdreams',date:'Вчера',status:'open'}
]

export const helpers = [
 {name:'doll.delivery',region:'Москва и МО',fee:'от 5%',time:'2–5 дней',rating:'4.9',reviews:38,detail:'Выкуп с Авито, Юлы и локальных барахолок.'},
 {name:'plastic.friend',region:'Санкт-Петербург',fee:'от 300 ₽',time:'1–4 дня',rating:'5.0',reviews:21,detail:'Проверка состояния по фото и видео перед оплатой.'},
 {name:'toy.hunter',region:'Казань',fee:'от 7%',time:'3–7 дней',rating:'4.8',reviews:16,detail:'Помощь с поиском редких выпусков и торгом.'}
]
export const intlHelpers = [
 {name:'dollpost.eu',region:'Германия · ЕС',fee:'8% + доставка',time:'2–4 недели',box:'Коробка формируется',rating:'4.9',reviews:52},
 {name:'pinkparcel',region:'США',fee:'от $10 за посылку',time:'3–6 недель',box:'Приём посылок открыт',rating:'4.8',reviews:34},
 {name:'toybridge.jp',region:'Япония',fee:'10%',time:'3–5 недель',box:'Отправка раз в месяц',rating:'5.0',reviews:19}
]
