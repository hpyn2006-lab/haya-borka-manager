
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

const css = `
*{box-sizing:border-box}
body{margin:0;background:#f5f0e5;color:#211d18;font-family:Arial,sans-serif}
button,input,select,textarea{font:inherit}
.app{min-height:100vh}
.header{background:#171511;color:#e5c477;padding:18px 22px;display:flex;justify-content:space-between;align-items:center;gap:12px}
.brand{font-size:20px;font-weight:bold}
.sub{font-size:12px;color:#d8c9a5;margin-top:5px}
.layout{display:flex;min-height:calc(100vh - 65px)}
.sidebar{width:215px;background:#211e19;padding:18px 12px;flex-shrink:0}
.nav{width:100%;border:0;background:transparent;color:#eee2c7;text-align:left;padding:13px;border-radius:8px;margin-bottom:5px;cursor:pointer}
.nav.active,.nav:hover{background:#b58b3b;color:#171511}
.main{padding:22px;width:100%;max-width:1250px;margin:auto}
h2{margin:0 0 18px}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:12px;margin-bottom:20px}
.card,.panel{background:white;border:1px solid #e8dfcd;border-radius:12px;padding:17px}
.card small{color:#786e5c}
.number{font-size:25px;font-weight:bold;margin-top:10px;color:#98712b}
.panel{margin-bottom:16px}
.formgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px}
label{display:block;font-size:13px;margin-bottom:6px;color:#554b3a}
input,select,textarea{width:100%;padding:11px;border:1px solid #d8cfbd;border-radius:7px;background:#fff}
textarea{min-height:75px}
.field{margin-bottom:12px}
.btn{border:0;background:#a98032;color:white;padding:11px 17px;border-radius:7px;cursor:pointer;font-weight:bold}
.btn.dark{background:#25211b}
.btn.red{background:#a44235}
.btn:disabled{opacity:.5}
.tablewrap{overflow-x:auto}
table{border-collapse:collapse;width:100%;min-width:650px}
th,td{padding:11px 9px;border-bottom:1px solid #eee6d8;text-align:left;font-size:13px}
th{background:#f6f1e7;color:#66512a}
.status{padding:5px 8px;border-radius:20px;background:#eee5d2;font-size:11px}
.login{max-width:390px;margin:12vh auto;padding:25px;background:white;border-radius:14px;border:1px solid #e5d8bd}
.login h2{color:#a17a2e}
.muted{color:#817767;font-size:13px}
.message{padding:11px;background:#f4ead5;border-radius:7px;margin-bottom:12px}
@media(max-width:650px){
.layout{display:block}
.sidebar{width:100%;display:flex;overflow-x:auto;padding:8px;gap:5px}
.nav{white-space:nowrap;width:auto;margin:0;padding:10px}
.main{padding:13px}
.header{padding:14px}
.brand{font-size:17px}
}
`;

function App(){
 const [session,setSession]=useState(null);
 const [page,setPage]=useState("Dashboard");
 const [loading,setLoading]=useState(true);
 const [email,setEmail]=useState("");
 const [password,setPassword]=useState("");
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState("");
 const [orders,setOrders]=useState([]);
 const [items,setItems]=useState([]);
 const [expenses,setExpenses]=useState([]);
 const [customers,setCustomers]=useState([]);
 const [period,setPeriod]=useState("month");

 const [form,setForm]=useState({
  name:"",phone:"",district:"",thana:"",union_name:"",village:"",
  address:"",order_date:new Date().toISOString().slice(0,10),
  design_code:"A",color:"Black",size:"52",borka_qty:1,
  hijab_qty:0,unit_cost:0,sale_total:0,courier_cost:0,
  packaging_cost:0,other_cost:0,notes:""
 });

 useEffect(()=>{
  supabase.auth.getSession().then(({data})=>{
   setSession(data.session);
   setLoading(false);
  });
  const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,s)=>{
   setSession(s);
   setLoading(false);
  });
  return ()=>subscription.unsubscribe();
 },[]);

 useEffect(()=>{
  if(session) loadData();
 },[session]);

 async function loadData(){
  const [o,i,e,c]=await Promise.all([
   supabase.from("orders").select("*").order("created_at",{ascending:false}),
   supabase.from("order_items").select("*"),
   supabase.from("expenses").select("*"),
   supabase.from("customers").select("*")
  ]);
  if(o.error||i.error||e.error||c.error){
   setError("ডেটা লোড করতে সমস্যা হয়েছে। Supabase Table ও Policy পরীক্ষা করো।");
  }else{
   setOrders(o.data||[]);
   setItems(i.data||[]);
   setExpenses(e.data||[]);
   setCustomers(c.data||[]);
  }
 }

 async function login(e){
  e.preventDefault();setBusy(true);setError("");
  const {error}=await supabase.auth.signInWithPassword({email,password});
  if(error)setError(error.message);
  setBusy(false);
 }

 async function logout(){
  await supabase.auth.signOut();
 }

 function change(key,value){
  setForm(old=>({...old,[key]:value}));
 }

 async function saveOrder(e){
  e.preventDefault();setBusy(true);setError("");
  try{
   if(!form.name||!form.phone)throw new Error("কাস্টমারের নাম ও ফোন নম্বর দিতে হবে।");
   const {data:customer,error:ce}=await supabase.from("customers").insert({
    name:form.name,phone:form.phone,district:form.district,
    thana:form.thana,union_name:form.union_name,
    village:form.village,address:form.address
   }).select().single();
   if(ce)throw ce;

   const {data:order,error:oe}=await supabase.from("orders").insert({
    customer_id:customer.id,
    order_number:"HB-"+Date.now().toString().slice(-8),
    order_date:form.order_date,
    sale_total:Number(form.sale_total)||0,
    courier_name:"Steadfast",
    courier_cost:Number(form.courier_cost)||0,
    packaging_cost:Number(form.packaging_cost)||0,
    other_cost:Number(form.other_cost)||0,
    status:"pending",
    notes:form.notes
   }).select().single();
   if(oe)throw oe;

   const rows=[];
   if(Number(form.borka_qty)>0)rows.push({
    order_id:order.id,product_type:"borka",
    design_code:form.design_code,color:form.color,
    size:form.size,quantity:Number(form.borka_qty),
    unit_cost:Number(form.unit_cost)||0,
    line_sale_amount:Number(form.sale_total)||0,
    is_procured:false
   });
   if(Number(form.hijab_qty)>0)rows.push({
    order_id:order.id,product_type:"hijab",
    design_code:"Hijab",color:form.color,size:"Free",
    quantity:Number(form.hijab_qty),unit_cost:0,
    line_sale_amount:0,is_procured:false
   });
   if(rows.length){
    const {error:ie}=await supabase.from("order_items").insert(rows);
    if(ie)throw ie;
   }
   alert("অর্ডার সফলভাবে সংরক্ষণ হয়েছে।");
   setForm({...form,name:"",phone:"",district:"",thana:"",
    union_name:"",village:"",address:"",notes:"",
    sale_total:0,courier_cost:0,packaging_cost:0,other_cost:0,
    borka_qty:1,hijab_qty:0});
   await loadData();setPage("Orders");
  }catch(err){
   setError(err.message||"অর্ডার সংরক্ষণ করা যায়নি।");
  }
  setBusy(false);
 }

 async function updateStatus(id,status){
  const {error}=await supabase.from("orders").update({status}).eq("id",id);
  if(error)alert(error.message);
  else loadData();
 }

 async function markProcured(id){
  const {error}=await supabase.from("order_items").update({is_procured:true}).eq("id",id);
  if(error)alert(error.message);
  else loadData();
 }

 const today=new Date().toISOString().slice(0,10);
 const month=today.slice(0,7);
 const lastMonth=new Date(new Date().getFullYear(),new Date().getMonth()-1,1).toISOString().slice(0,7);
 const filtered=orders.filter(o=>{
  if(period==="today")return o.order_date===today;
  if(period==="month")return o.order_date?.startsWith(month);
  if(period==="last")return o.order_date?.startsWith(lastMonth);
  return true;
 });
 const totalSales=filtered.filter(o=>o.status==="delivered").reduce((s,o)=>s+Number(o.sale_total||0),0);
 const totalCost=filtered.filter(o=>o.status==="delivered").reduce((s,o)=>s+Number(o.courier_cost||0)+Number(o.packaging_cost||0)+Number(o.other_cost||0),0);
 const cogs=filtered.filter(o=>o.status==="delivered").reduce((s,o)=>{
  const its=items.filter(i=>i.order_id===o.id);
  return s+its.reduce((a,i)=>a+Number(i.unit_cost||0)*Number(i.quantity||0),0);
 },0);
 const profit=totalSales-totalCost-cogs;
 const pendingItems=items.filter(i=>!i.is_procured);
 const grouped={};
 pendingItems.forEach(i=>{
  const key=[i.design_code,i.color,i.size].join(" / ");
  grouped[key]=(grouped[key]||0)+Number(i.quantity||0);
 });

 if(loading)return <><style>{css}</style><div className="main">লোড হচ্ছে...</div></>;
 if(!session)return <><style>{css}</style><div className="login">
  <h2>Haya Borka Manager</h2>
  <p className="muted">Haya Borka House - Admin Login</p>
  {error&&<div className="message">{error}</div>}
  <form onSubmit={login}>
   <div className="field"><label>Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></div>
   <div className="field"><label>Password</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></div>
   <button className="btn" disabled={busy}>{busy?"অপেক্ষা করো...":"Login"}</button>
  </form>
 </div></>;

 const nav=["Dashboard","New Order","Orders","Factory Purchase","Accounts & Profit","Customers"];
 return <><style>{css}</style><div className="app">
  <header className="header">
   <div><div className="brand">HAYA BORKA MANAGER</div><div className="sub">Haya Borka House • Admin Panel</div></div>
   <button className="btn dark" onClick={logout}>Logout</button>
  </header>
  <div className="layout">
   <aside className="sidebar">{nav.map(n=><button key={n} className={"nav "+(page===n?"active":"")} onClick={()=>setPage(n)}>{n}</button>)}</aside>
   <main className="main">
    {error&&<div className="message">{error}<button onClick={()=>setError("")}> ✕ </button></div>}

    {page==="Dashboard"&&<>
     <h2>Dashboard</h2>
     <div className="field"><label>রিপোর্ট সময়</label>
      <select value={period} onChange={e=>setPeriod(e.target.value)}>
       <option value="today">আজ</option><option value="month">এই মাস</option>
       <option value="last">গত মাস</option><option value="all">সর্বমোট</option>
      </select>
     </div>
     <div className="cards">
      <div className="card"><small>মোট অর্ডার</small><div className="number">{filtered.length}</div></div>
      <div className="card"><small>Pending</small><div className="number">{filtered.filter(o=>o.status==="pending").length}</div></div>
      <div className="card"><small>Sent</small><div className="number">{filtered.filter(o=>o.status==="sent").length}</div></div>
      <div className="card"><small>Delivered</small><div className="number">{filtered.filter(o=>o.status==="delivered").length}</div></div>
      <div className="card"><small>Returned</small><div className="number">{filtered.filter(o=>o.status==="returned").length}</div></div>
      <div className="card"><small>Delivered Sales</small><div className="number">৳{totalSales.toLocaleString()}</div></div>
      <div className="card"><small>আনুমানিক লাভ</small><div className="number">৳{profit.toLocaleString()}</div></div>
     </div>
     <div className="panel"><h3>সাম্প্রতিক অর্ডার</h3>
      <div className="tablewrap"><table><thead><tr><th>Order</th><th>তারিখ</th><th>বিক্রয়</th><th>Status</th></tr></thead>
       <tbody>{filtered.slice(0,7).map(o=><tr key={o.id}><td>{o.order_number}</td><td>{o.order_date}</td><td>৳{o.sale_total}</td><td><span className="status">{o.status}</span></td></tr>)}</tbody>
      </table></div>
     </div>
    </>}

    {page==="New Order"&&<>
     <h2>নতুন অর্ডার</h2>
     <form className="panel" onSubmit={saveOrder}>
      <h3>কাস্টমারের তথ্য</h3>
      <div className="formgrid">
       {[["name","নাম"],["phone","ফোন"],["district","জেলা"],["thana","থানা / উপজেলা"],["union_name","ইউনিয়ন / এলাকা"],["village","গ্রাম"]].map(([k,l])=><div className="field" key={k}><label>{l}</label><input required={k==="name"||k==="phone"} value={form[k]} onChange={e=>change(k,e.target.value)}/></div>)}
      </div>
      <div className="field"><label>সম্পূর্ণ ঠিকানা</label><textarea value={form.address} onChange={e=>change("address",e.target.value)}/></div>
      <h3>অর্ডারের তথ্য</h3>
      <div className="formgrid">
       <div className="field"><label>অর্ডারের তারিখ</label><input type="date" value={form.order_date} onChange={e=>change("order_date",e.target.value)}/></div>
       <div className="field"><label>ডিজাইন কোড</label><input value={form.design_code} onChange={e=>change("design_code",e.target.value)}/></div>
       <div className="field"><label>কালার</label><input value={form.color} onChange={e=>change("color",e.target.value)}/></div>
       <div className="field"><label>সাইজ</label><select value={form.size} onChange={e=>change("size",e.target.value)}>{["50","52","54","56"].map(x=><option key={x}>{x}</option>)}</select></div>
       <div className="field"><label>বোরকা পরিমাণ</label><input type="number" min="0" value={form.borka_qty} onChange={e=>change("borka_qty",e.target.value)}/></div>
       <div className="field"><label>হিজাব পরিমাণ</label><input type="number" min="0" value={form.hijab_qty} onChange={e=>change("hijab_qty",e.target.value)}/></div>
       <div className="field"><label>প্রতি পিস ক্রয়মূল্য</label><input type="number" min="0" value={form.unit_cost} onChange={e=>change("unit_cost",e.target.value)}/></div>
       <div className="field"><label>মোট বিক্রয়মূল্য</label><input type="number" min="0" value={form.sale_total} onChange={e=>change("sale_total",e.target.value)}/></div>
       <div className="field"><label>Steadfast কুরিয়ার খরচ</label><input type="number" min="0" value={form.courier_cost} onChange={e=>change("courier_cost",e.target.value)}/></div>
       <div className="field"><label>প্যাকেজিং খরচ</label><input type="number" min="0" value={form.packaging_cost} onChange={e=>change("packaging_cost",e.target.value)}/></div>
       <div className="field"><label>অন্যান্য খরচ</label><input type="number" min="0" value={form.other_cost} onChange={e=>change("other_cost",e.target.value)}/></div>
      </div>
      <div className="field"><label>নোট</label><textarea value={form.notes} onChange={e=>change("notes",e.target.value)}/></div>
      <button className="btn" disabled={busy}>{busy?"সংরক্ষণ হচ্ছে...":"অর্ডার সংরক্ষণ করো"}</button>
     </form>
    </>}

    {page==="Orders"&&<>
     <h2>সকল অর্ডার</h2>
     <div className="panel tablewrap"><table><thead><tr><th>Order ID</th><th>তারিখ</th><th>বিক্রয়</th><th>Status</th><th>পরিবর্তন</th></tr></thead>
      <tbody>{orders.map(o=><tr key={o.id}><td>{o.order_number}</td><td>{o.order_date}</td><td>৳{o.sale_total}</td><td>{o.status}</td><td><select value={o.status} onChange={e=>updateStatus(o.id,e.target.value)}>
       <option value="pending">Pending</option><option value="sent">Sent</option><option value="delivered">Delivered</option><option value="returned">Returned</option><option value="cancelled">Cancelled</option>
      </select></td></tr>)}</tbody>
     </table></div>
    </>}

    {page==="Factory Purchase"&&<>
     <h2>Factory Purchase List</h2>
     <p className="muted">যেসব অর্ডারের পণ্য এখনো কেনা হয়নি, সেগুলোর একত্রিত তালিকা। এটি Stock হিসাব নয়।</p>
     <div className="panel tablewrap"><table><thead><tr><th>ডিজাইন</th><th>কালার</th><th>সাইজ</th><th>মোট পরিমাণ</th></tr></thead>
      <tbody>{Object.entries(grouped).map(([key,qty])=><tr key={key}><td>{key.split(" / ")[0]}</td><td>{key.split(" / ")[1]}</td><td>{key.split(" / ")[2]}</td><td>{qty}</td></tr>)}</tbody>
     </table></div>
     <div className="panel"><h3>কেনা বাকি পণ্য</h3>
      {pendingItems.map(i=><div key={i.id} style={{padding:"10px 0",borderBottom:"1px solid #eee"}}>{i.design_code} / {i.color} / {i.size} — {i.quantity} পিস <button className="btn" onClick={()=>markProcured(i.id)}>কেনা হয়েছে</button></div>)}
      {!pendingItems.length&&<p className="muted">কেনার জন্য কোনো পণ্য বাকি নেই।</p>}
     </div>
    </>}

    {page==="Accounts & Profit"&&<>
     <h2>Accounts & Profit</h2>
     <div className="field"><label>রিপোর্ট সময়</label><select value={period} onChange={e=>setPeriod(e.target.value)}><option value="today">আজ</option><option value="month">এই মাস</option><option value="last">গত মাস</option><option value="all">সর্বমোট</option></select></div>
     <div className="cards">
      <div className="card"><small>Delivered Sales</small><div className="number">৳{totalSales.toLocaleString()}</div></div>
      <div className="card"><small>পণ্য ক্রয়মূল্য</small><div className="number">৳{cogs.toLocaleString()}</div></div>
      <div className="card"><small>কুরিয়ার ও অন্যান্য খরচ</small><div className="number">৳{totalCost.toLocaleString()}</div></div>
      <div className="card"><small>আনুমানিক নেট লাভ</small><div className="number">৳{profit.toLocaleString()}</div></div>
     </div>
     <div className="panel"><p className="muted">লাভের হিসাব আপাতত Delivered অর্ডার, পণ্যের ক্রয়মূল্য, কুরিয়ার, প্যাকেজিং ও অন্যান্য খরচ দিয়ে করা হচ্ছে। Return-এর পূর্ণ হিসাব পরের ধাপে যুক্ত হবে।</p></div>
    </>}

    {page==="Customers"&&<>
     <h2>Customers</h2>
     <div className="panel tablewrap"><table><thead><tr><th>নাম</th><th>ফোন</th><th>জেলা</th><th>থানা</th><th>ঠিকানা</th></tr></thead>
      <tbody>{customers.map(c=><tr key={c.id}><td>{c.name}</td><td>{c.phone}</td><td>{c.district}</td><td>{c.thana}</td><td>{c.address}</td></tr>)}</tbody>
     </table></div>
    </>}
   </main>
  </div>
 </div></>;
}

createRoot(document.getElementById("root")).render(<App/>);
