'use client';
import {useEffect,useMemo,useState} from 'react';
import Link from 'next/link';
import {products,jobs,getProduct,validIds,total,recommend,demoCheckout,safeSubscriptions} from '@/lib/catalog';
const money=n=>new Intl.NumberFormat('fa-IR').format(n);
const categories=['همه','هوش مصنوعی','برنامه‌نویسی','طراحی','بهره‌وری','سرگرمی'];
const nav=[['market','▦','فروشگاه'],['advisor','✧','مشاور اشتراک'],['compare','⇄','مقایسه'],['workspace','◉','فضای کار AI'],['wallet','▤','اشتراک‌های من'],['cart','◫','سبد خرید'],['teams','♧','تیم‌ها']];
const starter=[{id:'orbit-ai',days:12,remind:true},{id:'notion',days:25,remind:false}];
export default function Home(){
 const [tab,setTab]=useState('market'),[category,setCategory]=useState('همه'),[query,setQuery]=useState(''),[sort,setSort]=useState('featured'),[cart,setCart]=useState([]),[compare,setCompare]=useState([]),[subs,setSubs]=useState(starter),[orders,setOrders]=useState(0),[ready,setReady]=useState(false),[notice,setNotice]=useState(''),[job,setJob]=useState('general'),[budget,setBudget]=useState(500000),[suggestions,setSuggestions]=useState(null),[model,setModel]=useState('انتخاب هوشمند'),[prompt,setPrompt]=useState(''),[reply,setReply]=useState(''),[seats,setSeats]=useState(10),[seatCost,setSeatCost]=useState(490000),[details,setDetails]=useState(null);
 useEffect(()=>{try{const raw=localStor���q�^