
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
.header{background:#171511;color:#e5c477;padding:17px 20px;display:flex;justify-content:space-between;align-items:center}
.brand{font-size:19px;font-weight:bold}
.sub{font-size:12px;color:#d8c9a5;margin-top:5px}
.layout{display:flex;min-height:calc(100vh - 60px)}
.sidebar{width:210px;background:#211e19;padding:15px 10px;flex-shrink:0}
.nav{width:100%;border:0;background:transparent;color:#eee2c7;text-align:left;padding:13px;border-radius:8px;margin-bottom:5px;cursor:pointer}
.nav.active{background:#b58b3b;color:#171511}
.main{padding:22px;width:100%;max-width:1250px;margin:auto}
h2{margin:0 0 18px}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin-bottom:20px}
.card,.panel{background:white;border:1px solid #e8dfcd;border-radius:12px;padding:16px;margin-bottom:15px}
.card small,.muted{color:#817767}
.number{font-size:24px;font-weight:bold;margin-top:9px;color:#98712b}
.formgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px}
.field{margin-bottom:12px}
label{display:block;font-size:13px;margin-bottom:6px;color:#554b3a}
input,select,textarea{width:100%;padding:11px;border:1px solid #d8cfbd;border-radius:7px;background:white}
textarea{min-height:110px}
.btn{border:0;background:#a98032;color:white;padding:11px 17px;border-radius:7px;cursor:pointer;font-weight:bold}
.dark{background:#25211b}
.message{padding:11px;background:#f4ead5;border-radius:7px;margin-bottom:12px}
.tablewrap{overflow-x:auto}
table{border-collapse:collapse;width:100%;min-width:600px}
th,td{padding:10px;border-bottom:1px solid #eee6d8;text-align:left;font-size:13px}
th{background:#f6f1e7;color:#66512a}
.login{max-width:390px;margin:12vh auto;padding:25px;background:white;border-radius:14px}
@media(max-width:650px){.layout{display:block}.sidebar{width:100%;display:flex;overflow-x:auto;padding:8px;gap:5px}.nav{white-space:nowrap;width:auto;margin:0;padding:10px}.main{padding:13px}.header{padding:14px}}

/* ===== HAYA BORKA PREMIUM DASHBOARD ===== */

.dashboard{
  background:#0d0c0a;
  color:#fff8e8;
  padding:18px;
  border-radius:16px;
  min-height:100vh;
}

.dashboard h2,
.dashboard h3{
  color:#f5d17a;
}

.dashboard-banner{
  background:linear-gradient(110deg,#17130d,#332713,#100e0b);
  border:1px solid #80632d;
  border-radius:13px;
  padding:22px;
  margin-bottom:18px;
}

.dashboard-banner h2{
  font-size:27px;
  margin:0 0 7px;
  color:#f3d17e;
}

.dashboard-banner p{
  color:#e5d8bd;
  margin:0;
  font-size:13px;
}

.dashboard .panel,
.dashboard .card{
  background:linear-gradient(145deg,#191714,#0f0e0c);
  border:1px solid #554326;
  border-radius:13px;
  color:#fff8e8;
  box-shadow:0 4px 15px #0005;
}

.dashboard .card{
  padding:17px;
  min-height:95px;
}

.dashboard .card small{
  color:#e8d8b5;
  font-size:12px;
}

.dashboard .number{
  color:#f2c75f;
  font-size:24px;
}

.dashboard .cards{
  grid-template-columns:repeat(auto-fit,minmax(145px,1fr));
  gap:12px;
}

.dashboard .field label{
  color:#ead9b8;
}

.dashboard input,
.dashboard select{
  background:#211e18;
  color:#fff3d5;
  border:1px solid #725b30;
}

.dashboard .chart-grid{
  display:grid;
  grid-template-columns:1.15fr 1fr;
  gap:14px;
}

.dashboard .chart-panel{
  background:#15130f;
  border:1px solid #574528;
  border-radius:13px;
  padding:17px;
  min-width:0;
}

.dashboard .chart-panel h3{
  margin:0 0 15px;
  font-size:16px;
}

.dashboard .summary-grid{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(150px,1fr));
  gap:12px;
  margin-top:15px;
}

.dashboard .summary-item{
  background:#171511;
  border:1px solid #574528;
  border-radius:12px;
  padding:15px;
}

.dashboard .summary-item small{
  color:#e7d7b5;
}

.dashboard .summary-item strong{
  display:block;
  color:#f4ce70;
  font-size:19px;
  margin-top:9px;
}

.dashboard .profit-highlight{
  background:linear-gradient(120deg,#e8bd54,#ffe5a0);
  color:#17120a;
  border-radius:12px;
  padding:16px;
}

.dashboard .profit-highlight strong{
  color:#17120a;
  font-size:24px;
}

.dashboard .bottom-grid{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:14px;
  margin-top:15px;
}

.dashboard table{
  min-width:500px;
}

.dashboard th{
  background:#28231a;
  color:#f3d17e;
}

.dashboard td{
  color:#f5ead5;
  border-bottom:1px solid #393126;
}

@media(max-width:750px){
  .dashboard{
    padding:12px;
    border-radius:0;
  }

  .dashboard .chart-grid,
  .dashboard .bottom-grid{
    grid-template-columns:1fr;
  }

  .dashboard .dashboard-banner h2{
    font-size:22px;
  }

  .dashboard .cards{
    grid-template-columns:repeat(2,minmax(0,1fr));
    gap:9px;
  }

  .dashboard .card{
    padding:12px;
    min-width:0;
  }

  .dashboard .number{
    font-size:20px;
  }
}

`;

 const emptyOrder = {
  sl:"", name:"", phone:"", address:"",
  district:"", thana:"", village:"",
  design_code:"", color:"",
  size:"52", quantity:1,
  product_price:0, courier_cost:0,
  sale_total:0, unit_cost:0,
  order_date:new Date().toISOString().slice(0,10),
  items:[],
  notes:""
};


function parseOrder(raw){
  const get = (regex) => raw.match(regex)?.[1]?.trim() || "";

  const sl = get(/SL\s*[-:]\s*(\d+)/i);
  const name = get(/^(?:নাম|name|nam)\s*[-:：]?\s*(.+)$/im);
  const phone = get(/(?:নাম্বার|নম্বর|মোবাইল(?:\s*নাম্বার)?|mobile(?:\s*number)?|number)\s*[-:：]?\s*([0-9০-৯]{11})/i);

  const district = get(/^জেলা\s*[-:：]?\s*(.+)$/im);
  const thana = get(/^(?:থানা|উপজেলা)\s*[-:：]?\s*(.+)$/im);
  const village = get(/^(?:গ্রাম|village)\s*[-:：]?\s*(.+)$/im);
  const oldAddress = get(/^(?:add(?:ress)?|ঠিকানা)\s*[-:：]?\s*(.+)$/im);

  const size = get(/^(?:সাইজ|size)\s*[-:：]?\s*(\d+)/im);

  const product = raw.match(/^[ \t]*([A-Z0-9]+)[ \t]*[-–][ \t]*([A-Za-z]+)(?=[ \t,+]|$)/im);

  const comboMatch = raw.match(/combo\s*\d+\s*[-–]\s*(\d+)\s*set/i);
  const quantityMatch = raw.match(/(\d+)\s*(?:set|pc|pcs)\b/i);

  const comboQty = comboMatch ? Number(comboMatch[1]) : 0;
  const isCombo = comboQty > 0;

  const totalMatch = raw.match(/Total\s*[-:]\s*(\d+)(?:\s*\+\s*(\d+)\s*=\s*(\d+))?/i);

  const code = product ? product[1] : "";
  const color = product ? product[2].toLowerCase() : "";

  const explicitHijabColor = raw.match(
    /(?:hijab|হিজাব)\s*[-:：]?\s*(black|cream|golden|কালো|ক্রিম|গোল্ডেন)/i
  );

  const hijabColorMap = {
    black:"Black",
    কালো:"Black",
    cream:"Cream",
    ক্রিম:"Cream",
    golden:"Golden",
    গোল্ডেন:"Golden"
  };

  const defaultHijabColor =
    code.toUpperCase() === "B" ? "Golden" :
    code.toUpperCase() === "A" ? "Cream" : "";

  const hijabColor = explicitHijabColor
    ? hijabColorMap[explicitHijabColor[1].toLowerCase()]
    : defaultHijabColor;

  const address = [district, thana, village].filter(Boolean).join(", ") || oldAddress;

    const items = [];

  const productLine = raw.match(
    /^[ \t]*([A-Z0-9]+)[ \t]*[-–][ \t]*([A-Za-z]+)(.*)$/im
  );

    const borkaDetails = productLine
    ? productLine[3].split("+")[0]
    : "";

  const borkaQtyMatch = borkaDetails.match(
    /(\d+)\s*(?:pcs?|পিস)/i
  );

  const borkaQty = isCombo
    ? comboQty
    : (borkaQtyMatch ? Number(borkaQtyMatch[1]) : 1);

  const hasHijab = /(?:hijab|হিজাব)/i.test(raw);

  const hijabQtyMatch = raw.match(
    /(?:hijab|হিজাব)\s*[-:：]?\s*(\d+)\s*(?:pcs?|পিস)?/i
  );

  const hijabQty = hijabQtyMatch
    ? Number(hijabQtyMatch[1])
    : borkaQty;

  
const hasNikab = /(?:nikab|নিকাব)/i.test(raw);
const hasSunglass = /(?:sunglass|সানগ্লাস|চশমা)/i.test(raw);
const hasMask = /(?:mask|মাস্ক|মক্স)/i.test(raw);

if(isCombo){
  items.push(
    {product_type:"borka", design_code:code, color:color, size:size || "52", quantity:comboQty},
    {product_type:"hijab", design_code:"Hijab", color:hijabColor, size:"", quantity:comboQty},
    {product_type:"other", design_code:"Nikab", color:"", size:"", quantity:comboQty},
    {product_type:"other", design_code:"Sunglass", color:"", size:"", quantity:comboQty},
    {product_type:"other", design_code:"Mask", color:"", size:"", quantity:comboQty}
  );
} else {
  items.push({
    product_type:"borka",
    design_code:code,
    color:color,
    size:size || "52",
    quantity:borkaQty
  });

  if(hasHijab){
    items.push({
      product_type:"hijab",
      design_code:"Hijab",
      color:hijabColor,
      size:"",
      quantity:hijabQty
    });
  }

  if(hasNikab){
    items.push({
      product_type:"other",
      design_code:"Nikab",
      color:"",
      size:"",
      quantity:borkaQty
    });
  }

  if(hasSunglass){
    items.push({
      product_type:"other",
      design_code:"Sunglass",
      color:"",
      size:"",
      quantity:borkaQty
    });
  }

  if(hasMask){
    items.push({
      product_type:"other",
      design_code:"Mask",
      color:"",
      size:"",
      quantity:borkaQty
    });
  }
}

  const finalItems = items.map(item => ({
    ...item,
    unit_cost:0,
    line_sale_amount:0
  }));

  return {
    ...emptyOrder,
    sl,
    name,
    phone,
    address,
    district,
    thana,
    village,
    size:size || "52",
    design_code:code,
    color,
    quantity:borkaQty,
    product_price:totalMatch ? Number(totalMatch[3] || totalMatch[1]) : 0,
    courier_cost:totalMatch && totalMatch[2] ? Number(totalMatch[2]) : 0,
    sale_total:totalMatch ? Number(totalMatch[3] || totalMatch[1]) : 0,
    items:finalItems
  };
}
  
function App(){
 const [session,setSession]=useState(null);
 const [loading,setLoading]=useState(true);
 const [email,setEmail]=useState("");
 const [password,setPassword]=useState("");
 const [error,setError]=useState("");
 const [busy,setBusy]=useState(false);
  const [selectedOrders,setSelectedOrders]=useState([]);
  const [selectedDeleteOrders,setSelectedDeleteOrders]=useState([]);
  const [sending,setSending]=useState(false);
 const [page,setPage]=useState("Dashboard");
  const [dateFilter,setDateFilter]=useState("today");
const [customStart,setCustomStart]=useState("");
const [customEnd,setCustomEnd]=useState("");
 const [orders,setOrders]=useState([]);
 const [items,setItems]=useState([]);
 const [customers,setCustomers]=useState([]);
 const [raw,setRaw]=useState("");
 const [form,setForm]=useState(emptyOrder);
 const [parsed,setParsed]=useState(false);

 useEffect(()=>{
  supabase.auth.getSession().then(({data})=>{
   setSession(data.session);setLoading(false);
  });
  const {data:{subscription}}=supabase.auth.onAuthStateChange((_e,s)=>{
   setSession(s);setLoading(false);
  });
  return ()=>subscription.unsubscribe();
 },[]);

 useEffect(()=>{if(session)loadData()},[session]);

 async function loadData(){
  const [o,i,c]=await Promise.all([
   supabase.from("orders").select("*").order("created_at",{ascending:false}),
   supabase.from("order_items").select("*"),
   supabase.from("customers").select("*")
  ]);
  if(o.error||i.error||c.error){
   setError(o.error?.message||i.error?.message||c.error?.message);
   return;
  }
  setOrders(o.data||[]);setItems(i.data||[]);setCustomers(c.data||[]);
 }

  async function syncSteadfastStatuses() {
  setBusy(true);

  try {
    const { data: parcels, error } = await supabase
      .from("orders")
      .select("id, courier_consignment_id, status")
      .eq("status", "sent")
      .not("courier_consignment_id", "is", null);

    if (error) throw error;

    if (!parcels || parcels.length === 0) {
      alert("সিঙ্ক করার মতো কোনো পার্সেল নেই।");
      return;
    }

    let updated = 0;
    let failed = 0;

    for (const parcel of parcels) {
      try {
        const { data, error: apiError } =
          await supabase.functions.invoke("steadfast-sync", {
            body: {
              consignment_id: parcel.courier_consignment_id
            }
          });

        if (apiError) throw apiError;

        if (data?.delivery_status === "delivered") {
          const { error: updateError } = await supabase
            .from("orders")
            .update({ status: "delivered" })
            .eq("id", parcel.id);

          if (updateError) throw updateError;
          updated++;
        }

      } catch (err) {
        failed++;
      }
    }

    await loadData();

    alert(
      "সিঙ্ক সম্পন্ন!\nআপডেট: " + updated +
      "\nসমস্যা: " + failed
    );

  } catch (error) {
    alert("সিঙ্ক ব্যর্থ: " + error.message);
  } finally {
    setBusy(false);
  }
}
 async function login(e){
  e.preventDefault();setBusy(true);setError("");
  const {error}=await supabase.auth.signInWithPassword({email,password});
  if(error)setError(error.message);
  setBusy(false);
 }

 async function logout(){await supabase.auth.signOut()}

 function analyze(){
  const result=parseOrder(raw);
  setForm(result);
  setParsed(true);
  if(!result.name||!result.phone||!result.sl){
   setError("কিছু তথ্য পাওয়া যায়নি। Paste করা অর্ডারটি পরীক্ষা করো।");
  }else setError("");
 }

 async function saveOrder(e){
  e.preventDefault();setBusy(true);setError("");
  try{
   if(!form.name||!form.phone)throw new Error("নাম ও ফোন নম্বর প্রয়োজন।");

   const {data:allCustomers,error:customerError}=await supabase
  .from("customers")
  .select("*");

if(customerError)throw customerError;

const cleanPhone=value=>{
  let p=String(value||"").replace(/\D/g,"");

 if(p.startsWith("00880"))p="0"+p.slice(5);
else if(p.startsWith("880"))p="0"+p.slice(3);

return p;
};

let customer=allCustomers.find(
  c=>cleanPhone(c.phone)===cleanPhone(form.phone)
);

if(!customer){
  const {data:newCustomer,error:ce}=await supabase
    .from("customers")
    .insert({
      name:form.name,
      phone:form.phone,
      district:form.district,
      thana:form.thana,
      village:form.village,
      address:form.address || [
        form.district,form.thana,form.village
      ].filter(Boolean).join(", ")
    })
    .select()
    .single();

  if(ce)throw ce;
  customer=newCustomer;
}

   const {data:order,error:oe}=await supabase.from("orders").insert({
    customer_id:customer.id,
    order_number:form.sl ? "SL-"+form.sl : "HB-"+Date.now(),
    order_date:form.order_date,
    sale_total:Number(form.sale_total)||0,
    courier_name:"Steadfast",
    courier_cost:Number(form.courier_cost)||0,
    status:"pending",
    notes:form.notes
   }).select().single();
   if(oe)throw oe;

   
const itemsToSave = (form.items || [{
  product_type:"borka",
  design_code:form.design_code,
  color:form.color,
  size:form.size,
  quantity:Number(form.quantity)||1
}]).map(item => ({
  order_id:order.id,
  product_type:item.product_type,
  design_code:item.design_code,
  color:item.color,
  size:item.size,
  quantity:Number(item.quantity)||1,
  unit_cost:
  item.product_type==="borka" ? 700 :
  item.product_type==="hijab" ? 200 :
  item.design_code==="Nikab" ? 100 :
  item.design_code==="Sunglass" ? 150 :
  item.design_code==="Mask" ? 15 :
  Number(form.unit_cost)||0,
  line_sale_amount:0,
  is_procured:false
}));

if(itemsToSave.length){
  itemsToSave[0].line_sale_amount = Number(form.product_price)||0;
}

const {error:ie}=await supabase.from("order_items").insert(itemsToSave);
if(ie)throw ie;

   alert("অর্ডার সফলভাবে সেভ হয়েছে।");
   setRaw("");setForm(emptyOrder);setParsed(false);
   await loadData();setPage("Orders");
  }catch(err){setError(err.message||"সেভ করা যায়নি।")}
  setBusy(false);
 }

 
async function updateStatus(id,status){
  const currentOrder=orders.find(o=>o.id===id);

  const updateData={
    status,
    shipped_at:currentOrder?.shipped_at||null,
    delivered_at:currentOrder?.delivered_at||null,
    returned_at:currentOrder?.returned_at||null
  };

  const now=new Date().toISOString();

  if(status==="sent"&&!updateData.shipped_at){
    updateData.shipped_at=now;
  }

  if(status==="delivered"&&!updateData.delivered_at){
    updateData.delivered_at=now;
  }

  if(
    (status==="pending_return"||status==="return_received")
    &&!updateData.returned_at
  ){
    updateData.returned_at=now;
  }

  const {error}=await supabase
    .from("orders")
    .update(updateData)
    .eq("id",id);

  if(error)setError(error.message);
  else await loadData();
}

async function sendBulkToSteadfast(){
  
  if(selectedOrders.length===0){
    alert("আগে অর্ডার নির্বাচন করো।");
    return;
  }

  if(selectedOrders.length>500){
    alert("একবারে সর্বোচ্চ ৫০০টি অর্ডার পাঠানো যাবে।");
    return;
  }

  setSending(true);
  setError("");

  try{
    const selected=orders.filter(o=>
      selectedOrders.includes(o.id)&&o.status==="pending"
    );

    if(selected.length===0){
      throw new Error("পাঠানোর মতো নতুন অর্ডার পাওয়া যায়নি।");
    }

    const data=selected.map(order=>{
      const customer=customers.find(
        c=>c.id===order.customer_id
      );

      if(!customer){
        throw new Error(
          "কাস্টমারের তথ্য পাওয়া যায়নি: "+order.order_number
        );
      }

      let phone=String(customer.phone||"").replace(/\D/g,"");

      if(phone.startsWith("00880")) phone="0"+phone.slice(5);
      else if(phone.startsWith("880")) phone="0"+phone.slice(3);

      const address=[
        customer.address,
        customer.village,
        customer.thana,
        customer.district
      ].filter(Boolean);

      const uniqueAddress=[...new Set(address)];

      if(!customer.name||!/^01\d{9}$/.test(phone)||uniqueAddress.length===0){
        throw new Error(
          "নাম, সঠিক ১১ ডিজিটের ফোন বা ঠিকানা পরীক্ষা করো: "+
          order.order_number
        );
      }

      return {
        invoice:order.order_number,
        recipient_name:customer.name,
        recipient_phone:phone,
        recipient_address:uniqueAddress.join(", ").slice(0,490),
        cod_amount:Number(order.sale_total)||0
      };
    });
    
    const {data:result,error:apiError}=await supabase.functions.invoke(
      "swift-processor",
      {body:{data}}
    );

    if(apiError) throw apiError;

    if(!result||!Array.isArray(result.data)){
      throw new Error("Steadfast থেকে সঠিক Response পাওয়া যায়নি।");
    }

    let success=0;
    let failed=0;
    const successfulIds=[];

    for(const item of result.data){
      if(item.status!=="success"||!item.consignment_id){
        failed++;
        continue;
      }

      const order=selected.find(
        o=>o.order_number===item.invoice
      );

      if(!order){
        failed++;
        continue;
      }

      const {error:updateError}=await supabase
        .from("orders")
         .update({
  status:"sent",
  shipped_at:new Date().toISOString(),
  courier_tracking_id:item.tracking_code||null,
  courier_consignment_id:item.consignment_id,
  courier_tracking_link:item.tracking_link||null
})
        .eq("id",order.id)
        .eq("status","pending");

      if(updateError){
        failed++;
      }else{
        success++;
        successfulIds.push(order.id);
      }
    }

    setSelectedOrders(prev=>
      prev.filter(id=>!successfulIds.includes(id))
    );

    await loadData();

    alert(
      "Steadfast Bulk Send সম্পন্ন।\n"+
      "সফল: "+success+"\n"+
      "ব্যর্থ: "+failed
    );

  }catch(err){
    setError(err.message||"Bulk Send করা যায়নি।");
    alert("সমস্যা: "+(err.message||"Unknown error"));
  }

  setSending(false);
}

async function deleteSelectedOrders(){
  const allowedStatus=
    page==="Orders"?"pending":
    page==="Steadfast"?"sent":null;

  if(!allowedStatus){
    alert("এই পেজ থেকে ডিলিট করা যাবে না।");
    return;
  }

  const selected=orders.filter(o=>
    selectedDeleteOrders.includes(o.id)&&
    o.status===allowedStatus
  );

  if(selected.length===0){
    alert("আগে অর্ডার নির্বাচন করো।");
    return;
  }

  const confirmed=window.confirm(
    "নির্বাচিত "+selected.length+
    "টি অর্ডার ও সংশ্লিষ্ট পণ্যের তথ্য স্থায়ীভাবে ডিলিট করতে চাও?"
  );

  if(!confirmed)return;

  setBusy(true);
  setError("");

  try{
    const ids=selected.map(o=>o.id);

    const {error:itemError}=await supabase
      .from("order_items")
      .delete()
      .in("order_id",ids);

    if(itemError)throw itemError;

    const {error:orderError}=await supabase
      .from("orders")
      .delete()
      .in("id",ids)
      .eq("status",allowedStatus);

    if(orderError)throw orderError;

    setSelectedDeleteOrders(prev=>
      prev.filter(id=>!ids.includes(id))
    );

    setSelectedOrders(prev=>
      prev.filter(id=>!ids.includes(id))
    );

    await loadData();

    alert(ids.length+"টি অর্ডার ডিলিট হয়েছে।");

  }catch(err){
    setError(err.message||"অর্ডার ডিলিট করা যায়নি।");
    alert(err.message||"অর্ডার ডিলিট করা যায়নি।");
  }finally{
    setBusy(false);
  }
}

 async function markBought(id){
  const {error}=await supabase.from("order_items").update({is_procured:true}).eq("id",id);
  if(error)setError(error.message);
  else loadData();
 }

 const delivered=orders.filter(o=>o.status==="delivered");
 const returned=orders.filter(o=>o.status==="returned");

 const sales=delivered.reduce((s,o)=>s+Number(o.sale_total||0),0);

 const deliveredCost=delivered.reduce((s,o)=>
  s+Number(o.courier_cost||0)+Number(o.packaging_cost||0)+Number(o.other_cost||0),0
 );

 const returnedCost=returned.reduce((s,o)=>
  s+Number(o.courier_cost||0),0
 );

 const cogs=delivered.reduce((s,o)=>
  s+items.filter(i=>i.order_id===o.id).reduce((a,i)=>
   a+Number(i.unit_cost||0)*Number(i.quantity||0),0
  ),0
 );

 const totalCost=deliveredCost+returnedCost;
 const profit=sales-cogs-totalCost;
 const pendingItems=items.filter(i=>!i.is_procured);
 const grouped={};
 pendingItems.forEach(i=>{
  const k=[i.design_code,i.color,i.size].join(" / ");
  grouped[k]=(grouped[k]||0)+Number(i.quantity||0);
 });
const dateKey=(value)=>{
  if(!value)return "";
  const d=new Date(value);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
};

const now=new Date();
let rangeStart="";
let rangeEnd=dateKey(now);

if(dateFilter==="today"){
  rangeStart=dateKey(now);
}
else if(dateFilter==="month"){
  rangeStart=dateKey(new Date(now.getFullYear(),now.getMonth(),1));
}
else if(dateFilter==="lastMonth"){
  rangeStart=dateKey(new Date(now.getFullYear(),now.getMonth()-1,1));
  rangeEnd=dateKey(new Date(now.getFullYear(),now.getMonth(),0));
}
else if(dateFilter==="year"){
  rangeStart=dateKey(new Date(now.getFullYear(),0,1));
}
else if(dateFilter==="custom"){
  rangeStart=customStart;
  rangeEnd=customEnd || dateKey(now);
}

const inRange=(value)=>{
  if(dateFilter==="custom"&&(!customStart||!customEnd))return false;
  if(dateFilter==="custom"&&customStart>customEnd)return false;

  const d=dateKey(value);
  return d && d>=rangeStart && d<=rangeEnd;
};
const dashboardDelivered=orders.filter(o=>
  o.status==="delivered" && inRange(o.delivered_at)
);

const dashboardReturned=orders.filter(o=>
  o.status==="returned" && inRange(o.returned_at)
);

const dashboardSales=dashboardDelivered.reduce((s,o)=>
  s+Number(o.sale_total||0),0
);

const dashboardCogs=dashboardDelivered.reduce((s,o)=>
  s+items.filter(i=>i.order_id===o.id).reduce((a,i)=>
    a+Number(i.unit_cost||0)*Number(i.quantity||0),0
  ),0
);

const dashboardDeliveredCost=dashboardDelivered.reduce((s,o)=>
  s+Number(o.courier_cost||0)+Number(o.packaging_cost||0)+Number(o.other_cost||0),0
);

const dashboardReturnedCost=dashboardReturned.reduce((s,o)=>
  s+Number(o.courier_cost||0),0
);

const dashboardProfit=dashboardSales-dashboardCogs-dashboardDeliveredCost-dashboardReturnedCost;
 
// Daily Sales & Profit Chart Data
const dailyMap={};

dashboardDelivered.forEach(o=>{
  const key=dateKey(o.delivered_at);
  if(!key)return;

  if(!dailyMap[key]){
    dailyMap[key]={sales:0,profit:0};
  }

  const orderSales=Number(o.sale_total||0);
  const orderCogs=items
    .filter(i=>i.order_id===o.id)
    .reduce((sum,i)=>sum+Number(i.unit_cost||0)*Number(i.quantity||0),0);

  const orderCost=Number(o.courier_cost||0)+
    Number(o.packaging_cost||0)+Number(o.other_cost||0);

  dailyMap[key].sales+=orderSales;
  dailyMap[key].profit+=orderSales-orderCogs-orderCost;
});

const dailyChartData=Object.entries(dailyMap)
  .sort((a,b)=>a[0].localeCompare(b[0]))
  .slice(-7)
  .map(([date,data])=>({
    date,
    label:new Date(date+"T00:00:00").toLocaleDateString("bn-BD",{day:"numeric",month:"short"}),
    sales:data.sales,
    profit:data.profit
  }));

// Last 6 Months Sales Chart Data
const monthlyChartData=[];

for(let i=5;i>=0;i--){
  const d=new Date(now.getFullYear(),now.getMonth()-i,1);
  const key=dateKey(d);
  const nextKey=dateKey(new Date(d.getFullYear(),d.getMonth()+1,1));

  const monthSales=orders
    .filter(o=>{
      const deliveryDate=dateKey(o.delivered_at);
      return o.status==="delivered" &&
        deliveryDate>=key && deliveryDate<nextKey;
    })
    .reduce((sum,o)=>sum+Number(o.sale_total||0),0);

  monthlyChartData.push({
    label:d.toLocaleDateString("bn-BD",{month:"short"}),
    sales:monthSales
  });
}
const dailyMax=Math.max(
  1,
  ...dailyChartData.map(d=>d.sales),
  ...dailyChartData.map(d=>d.profit)
);

const monthlyMax=Math.max(
  1,
  ...monthlyChartData.map(d=>d.sales)
);
  // Top Selling Products
const productMap={};

dashboardDelivered.forEach(o=>{
  items
    .filter(i=>i.order_id===o.id)
    .forEach(i=>{
      const key=[
        i.product_type,
        i.design_code,
        i.color,
        i.size
      ].join("|");

      if(!productMap[key]){
        productMap[key]={
          type:i.product_type,
          name:i.design_code,
          color:i.color,
          size:i.size,
          quantity:0
        };
      }

      productMap[key].quantity+=Number(i.quantity||0);
    });
});

const topProducts=Object.values(productMap)
  .sort((a,b)=>b.quantity-a.quantity)
  .slice(0,5);
  if(loading)return <><style>{css}</style><div className="main">লোড হচ্ছে...</div></>;

 if(!session)return <><style>{css}</style><div className="login">
  <h2>Haya Borka Manager</h2>
  <p className="muted">Admin Login</p>
  {error&&<div className="message">{error}</div>}
  <form onSubmit={login}>
   <div className="field"><label>Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></div>
   <div className="field"><label>Password</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></div>
   <button className="btn" disabled={busy}>Login</button>
  </form>
 </div></>;

 const nav=[
  "Dashboard",
  "New Order",
  "Orders",
  "Steadfast",
  "Delivery",
  "Pending Return",
  "Return",
  "Factory Purchase",
  "Accounts & Profit",
  "Customers"
];

 return <><style>{css}</style>
 <header className="header"><div><div className="brand">HAYA BORKA MANAGER</div><div className="sub">Haya Borka House • Admin Panel</div></div><button className="btn dark" onClick={logout}>Logout</button></header>
 <div className="layout">
  <aside className="sidebar">{nav.map(n=><button key={n} className={"nav "+(page===n?"active":"")} onClick={()=>setPage(n)}>{n}</button>)}</aside>
  <main className="main">
   {error&&<div className="message">{error}</div>}

   
{page==="Dashboard"&&<>
 <div className="dashboard">

  {/* HEADER BANNER */}
  <div className="dashboard-banner">
   <h2>HAYA BORKA HOUSE</h2>
   <p>Premium Collection | Business Dashboard</p>
   <p style={{marginTop:12}}>স্বাগতম! আপনার ব্যবসার আজকের হিসাব দেখুন।</p>
  </div>

  {/* DATE FILTER */}
  <div className="panel">
   <h3>📅 তারিখ অনুযায়ী হিসাব</h3>
   <div className="field">
    <label>সময় নির্বাচন</label>
    <select value={dateFilter} onChange={e=>setDateFilter(e.target.value)}>
     <option value="today">আজকের হিসাব</option>
     <option value="month">চলতি মাস</option>
     <option value="lastMonth">গত মাস</option>
     <option value="year">চলতি বছর</option>
     <option value="custom">Custom Date</option>
    </select>
   </div>

   {dateFilter==="custom"&&<>
    <div className="formgrid">
     <div className="field">
      <label>শুরুর তারিখ</label>
      <input type="date" value={customStart} onChange={e=>setCustomStart(e.target.value)}/>
     </div>
     <div className="field">
      <label>শেষ তারিখ</label>
      <input type="date" value={customEnd} onChange={e=>setCustomEnd(e.target.value)}/>
     </div>
    </div>
   </>}
  </div>

  {/* ORDER SUMMARY */}
  <h3 style={{color:"#f3d17e"}}>Business Overview</h3>
  <div className="cards">
   <div className="card">
    <small>মোট অর্ডার</small>
    <div className="number">{orders.length}</div>
   </div>
   <div className="card">
    <small>Pending</small>
    <div className="number">{orders.filter(o=>o.status==="pending").length}</div>
   </div>
   <div className="card">
    <small>Sent</small>
    <div className="number">{orders.filter(o=>o.status==="sent").length}</div>
   </div>
   <div className="card">
    <small>Delivered</small>
    <div className="number">{dashboardDelivered.length}</div>
   </div>
   <div className="card">
    <small>Returned</small>
    <div className="number">{dashboardReturned.length}</div>
   </div>
  </div>

  {/* FINANCIAL SUMMARY */}
  <h3 style={{color:"#f3d17e"}}>Financial Summary</h3>
  <div className="cards">
   <div className="card">
    <small>Delivered Sales</small>
    <div className="number">৳{dashboardSales.toLocaleString()}</div>
   </div>
   <div className="card">
    <small>পণ্যের ক্রয়মূল্য</small>
    <div className="number">৳{dashboardCogs.toLocaleString()}</div>
   </div>
   <div className="card">
    <small>Delivered খরচ</small>
    <div className="number">৳{dashboardDeliveredCost.toLocaleString()}</div>
   </div>
   <div className="card">
    <small>Returned কুরিয়ার খরচ</small>
    <div className="number">৳{dashboardReturnedCost.toLocaleString()}</div>
   </div>
   <div className="card profit-highlight">
    <small>মোট লাভ</small>
    <strong>৳{dashboardProfit.toLocaleString()}</strong>
   </div>
  </div>

  {/* DAILY SALES & PROFIT */}
  <div className="chart-grid">
   <div className="chart-panel">
    <h3>Daily Sales & Profit</h3>
    <div style={{display:"flex",gap:15,fontSize:12,marginBottom:15}}>
     <span style={{color:"#e8bd54"}}>■ Sales</span>
     <span style={{color:"#8fc99b"}}>■ Profit</span>
    </div>

    {dailyChartData.length===0?
     <p className="muted">এই সময়ে কোনো Delivered অর্ডার নেই।</p>:
     <div style={{display:"flex",alignItems:"end",gap:10,height:190,overflowX:"auto",paddingTop:10}}>
      {dailyChartData.map(d=>
       <div key={d.date} style={{minWidth:42,flex:1,textAlign:"center",height:"100%",display:"flex",flexDirection:"column",justifyContent:"end"}}>
        <div style={{display:"flex",alignItems:"end",justifyContent:"center",gap:4,height:155}}>
         <div title={"Sales ৳"+d.sales} style={{width:13,height:Math.max(3,d.sales/dailyMax*145),background:"#e8bd54",borderRadius:"4px 4px 0 0"}}/>
         <div title={"Profit ৳"+d.profit} style={{width:13,height:Math.max(3,Math.max(0,d.profit)/dailyMax*145),background:"#8fc99b",borderRadius:"4px 4px 0 0"}}/>
        </div>
        <small style={{color:"#e8d8b5",fontSize:10,marginTop:7}}>{d.label}</small>
       </div>
      )}
     </div>
    }
   </div>

   {/* MONTHLY SALES */}
   <div className="chart-panel">
    <h3>Monthly Sales Comparison</h3>
    {monthlyChartData.every(d=>d.sales===0)?
     <p className="muted">এখনো কোনো Delivered বিক্রয় নেই।</p>:
     <div style={{display:"flex",alignItems:"end",gap:10,height:190,overflowX:"auto",paddingTop:10}}>
      {monthlyChartData.map((d,i)=>
       <div key={i} style={{minWidth:35,flex:1,textAlign:"center",height:"100%",display:"flex",flexDirection:"column",justifyContent:"end"}}>
        <div title={"৳"+d.sales.toLocaleString()} style={{width:"100%",height:Math.max(3,d.sales/monthlyMax*145),background:"linear-gradient(#f6d77f,#a98032)",borderRadius:"5px 5px 0 0"}}/>
        <small style={{color:"#e8d8b5",fontSize:11,marginTop:7}}>{d.label}</small>
       </div>
      )}
     </div>
    }
   </div>
  </div>

  {/* KEY SUMMARY */}
  <div className="chart-panel" style={{marginTop:15}}>
   <h3>Key Summary</h3>
   <div className="summary-grid">
    <div className="summary-item">
     <small>মোট বিক্রয়</small>
     <strong>৳{dashboardSales.toLocaleString()}</strong>
    </div>
    <div className="summary-item">
     <small>পণ্য ক্রয়মূল্য</small>
     <strong>৳{dashboardCogs.toLocaleString()}</strong>
    </div>
    <div className="summary-item">
     <small>মোট খরচ</small>
     <strong>৳{(dashboardDeliveredCost+dashboardReturnedCost).toLocaleString()}</strong>
    </div>
    <div className="summary-item">
     <small>নিট লাভ</small>
     <strong>৳{dashboardProfit.toLocaleString()}</strong>
    </div>
   </div>
  </div>

   {/* TOP PRODUCTS */}
  <div className="chart-panel" style={{marginTop:15}}>
   <h3>🏆 Top Products — সবচেয়ে বেশি বিক্রি</h3>

   {topProducts.length===0?
    <p className="muted">এখনো কোনো Delivered পণ্য বিক্রি হয়নি।</p>:
    <div className="tablewrap">
     <table>
      <thead>
       <tr>
        <th>ডিজাইন</th>
        <th>কালার</th>
        <th>সাইজ</th>
        <th>বিক্রি</th>
       </tr>
      </thead>
      <tbody>
       {topProducts.map((p,i)=>
        <tr key={i}>
         <td>{p.name}</td>
         <td>{p.color||"-"}</td>
         <td>{p.size||"-"}</td>
         <td>{p.quantity} পিস</td>
        </tr>
       )}
      </tbody>
     </table>
    </div>
   }
  </div>
   {/* RECENT ORDERS */}
  <div className="chart-panel" style={{marginTop:15}}>
   <h3>Recent Orders</h3>
   <div className="tablewrap">
    <table>
     <thead>
      <tr>
       <th>Order No.</th>
       <th>Date</th>
       <th>Sales</th>
       <th>Status</th>
      </tr>
     </thead>
     <tbody>
      {orders.slice(0,8).length===0?
       <tr><td colSpan="4">কোনো অর্ডার নেই</td></tr>:
       orders.slice(0,8).map(o=>
        <tr key={o.id}>
         <td>{o.order_number}</td>
         <td>{o.order_date}</td>
         <td>৳{Number(o.sale_total||0).toLocaleString()}</td>
         <td>{o.status}</td>
        </tr>
       )
      }
     </tbody>
    </table>
   </div>
  </div>

 </div>
</>}


   {page==="New Order"&&<>
    <h2>WhatsApp Order Paste</h2>
    <div className="panel">
     <label>WhatsApp থেকে পুরো অর্ডার এখানে Paste করো</label>
     <textarea placeholder={"SL- 432\nnam-lamia\nnumber -01789943550\nadd-gulsan, pinkcity, herlan\nsize-53\nB-coffe 1pc\nTotal - 800+80= 880 tk"} value={raw} onChange={e=>setRaw(e.target.value)}/>
     <button className="btn" style={{marginTop:10}} onClick={analyze}>অর্ডার বিশ্লেষণ করো</button>
    </div>

    {parsed&&<form className="panel" onSubmit={saveOrder}>
     <h3>অর্ডার যাচাই ও সংশোধন</h3>
      {form.phone&&(()=>{
 const cleanPhone=value=>{
  let p=String(value||"").replace(/\D/g,"");
  if(p.startsWith("880"))p="0"+p.slice(3);
  return p;
 };

 const matchedCustomers=customers.filter(c=>
  cleanPhone(c.phone)===cleanPhone(form.phone)
 );

 const customerIds=matchedCustomers.map(c=>c.id);

 const duplicateOrders=orders.filter(o=>
  customerIds.includes(o.customer_id)
 );

 return duplicateOrders.length>0&&(
  <div style={{
   background:"#ffe1e1",
   border:"2px solid #d93030",
   color:"#a00000",
   padding:14,
   borderRadius:10,
   marginBottom:15
  }}>
   <h3 style={{color:"#b00000",margin:"0 0 10px"}}>
    ⚠️ সতর্কতা! এই কাস্টমারের আগের অর্ডার আছে
   </h3>

   <p>একই ফোন নম্বরে {duplicateOrders.length}টি অর্ডার পাওয়া গেছে।</p>

   {duplicateOrders.map(o=>(
    <div key={o.id} style={{
     padding:"8px 0",
     borderTop:"1px solid #e9aaaa"
    }}>
     <strong>{o.order_number}</strong>
     {" — "}
     {o.status}
     <br/>
     <small>{o.order_date}</small>
    </div>
   ))}

   <strong>নতুন অর্ডারটি Save করার আগে আগের অর্ডারগুলো যাচাই করো।</strong>
  </div>
 );
})()}
     <div className="formgrid">
      {[
       ["sl","SL নম্বর"],
["name","কাস্টমারের নাম"],
["phone","ফোন নম্বর"],
["district","জেলা"],
["thana","থানা"],
["village","গ্রাম"],
["address","সম্পূর্ণ ঠিকানা"],
["design_code","ডিজাইন কোড"],
["color","কালার"],
["size","সাইজ"],
["quantity","পরিমাণ"],
["product_price","পণ্যের দাম"],
       ["courier_cost","ডেলিভারি চার্জ"],["sale_total","মোট টাকা"],
       ["unit_cost","প্রতি পিস ক্রয়মূল্য"]
      ].map(([k,l])=><div className="field" key={k}><label>{l}</label>
       <input type={["quantity","product_price","courier_cost","sale_total","unit_cost"].includes(k)?"number":"text"} value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})} required={["name","phone"].includes(k)}/>
      </div>)}
      <div className="field"><label>অর্ডারের তারিখ</label><input type="date" value={form.order_date} onChange={e=>setForm({...form,order_date:e.target.value})}/></div>
     </div>
     <div className="field"><label>নোট</label><textarea value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})}/></div>
     <button className="btn" disabled={busy}>{busy?"সেভ হচ্ছে...":"অর্ডার Save করো"}</button>
    </form>}
   </>}

   

{page==="Orders"&&<>
  <h2>নতুন অর্ডার — কুরিয়ারে পাঠানোর অপেক্ষায়</h2>

  <div className="panel">
    <div style={{display:"flex",gap:"10px",alignItems:"center",flexWrap:"wrap"}}>
      <button
        className="btn"
        onClick={sendBulkToSteadfast}
        disabled={sending||selectedOrders.length===0}
      >
        {sending?"পাঠানো হচ্ছে...":"Steadfast-এ পাঠাও ("+selectedOrders.length+")"}
      </button>

      <button
        className="btn dark"
        onClick={()=>setSelectedOrders([])}
      >
        নির্বাচন বাতিল
      </button>
      <button
  className="btn"
  style={{background:"#b00020",color:"#fff"}}
  onClick={deleteSelectedOrders}
  disabled={busy||selectedDeleteOrders.length===0}
>
  নির্বাচিত অর্ডার ডিলিট ({selectedDeleteOrders.length})
</button>
    </div>
  </div>

  <div className="panel tablewrap">
   <table>
     <th>
  <input
    type="checkbox"
    style={{width:"18px"}}
    checked={
      orders.filter(o=>o.status==="pending").length>0 &&
      orders.filter(o=>o.status==="pending").every(o=>selectedDeleteOrders.includes(o.id))
    }
    onChange={e=>
      setSelectedDeleteOrders(
        e.target.checked
          ? orders.filter(o=>o.status==="pending").map(o=>o.id)
          : []
      )
    }
  />
</th>
    <thead>
     <tr>
      <th>
       <input
        type="checkbox"
        style={{width:"18px"}}
        checked={
          orders.filter(o=>o.status==="pending").length>0 &&
          orders.filter(o=>o.status==="pending").every(o=>selectedOrders.includes(o.id))
        }
        onChange={e=>
          setSelectedOrders(
            e.target.checked
              ? orders.filter(o=>o.status==="pending").map(o=>o.id)
              : []
          )
        }
       />
      </th>
      <th>Order</th>
      <th>তারিখ</th>
      <th>বিক্রয়</th>
      <th>Status</th>
     </tr>
    </thead>

    <tbody>
     {orders.filter(o=>o.status==="pending").map(o=>
      <tr key={o.id}>
        <td>
  <input
    type="checkbox"
    style={{width:"18px"}}
    checked={selectedDeleteOrders.includes(o.id)}
    onChange={e=>
      setSelectedDeleteOrders(prev=>
        e.target.checked
          ? [...prev,o.id]
          : prev.filter(id=>id!==o.id)
      )
    }
  />
</td>
       <td>
        <input
         type="checkbox"
         style={{width:"18px"}}
         checked={selectedOrders.includes(o.id)}
         onChange={e=>
          setSelectedOrders(prev=>
            e.target.checked
              ? [...prev,o.id]
              : prev.filter(id=>id!==o.id)
          )
         }
        />
       </td>
       <td>{o.order_number}</td>
       <td>{o.order_date}</td>
       <td>৳{o.sale_total}</td>
       <td>কুরিয়ারে পাঠানো হয়নি</td>
      </tr>
     )}
    </tbody>
   </table>

   {orders.filter(o=>o.status==="pending").length===0&&
    <p>নতুন কোনো অর্ডার নেই।</p>
   }
  </div>
</>}

{page==="Steadfast"&&<>
  <h2>Steadfast — কুরিয়ারে পাঠানো পার্সেল</h2>
    <div className="panel">
    <button
      className="btn"
      style={{background:"#087f5b",color:"#fff",marginRight:"10px"}}
      onClick={syncSteadfastStatuses}
      disabled={busy}
    >
      Steadfast Status Sync
    </button>

    <button
      className="btn"
      style={{background:"#b00020",color:"#fff"}}
      onClick={deleteSelectedOrders}
      disabled={busy||selectedDeleteOrders.length===0}
    >
      নির্বাচিত পার্সেল ডিলিট ({selectedDeleteOrders.length})
    </button>
  </div>

  <div className="panel tablewrap">
   <table>
    <thead>
     <tr>
      <th>
       <input
        type="checkbox"
        style={{width:"18px"}}
        checked={
          orders.filter(o=>o.status==="sent").length>0 &&
          orders.filter(o=>o.status==="sent").every(o=>selectedDeleteOrders.includes(o.id))
        }
        onChange={e=>
          setSelectedDeleteOrders(prev=>
            e.target.checked
              ? [...new Set([...prev,...orders.filter(o=>o.status==="sent").map(o=>o.id)])]
              : prev.filter(id=>!orders.some(o=>o.id===id&&o.status==="sent"))
          )
        }
       />
      </th>
      <th>Order</th>
      <th>তারিখ</th>
      <th>বিক্রয়</th>
      <th>Tracking ID</th>
      <th>Status</th>
     </tr>
    </thead>
    <tbody>
     {orders.filter(o=>o.status==="sent").map(o=>
      <tr key={o.id}>
       <td>
        <input
         type="checkbox"
         style={{width:"18px"}}
         checked={selectedDeleteOrders.includes(o.id)}
         onChange={e=>
          setSelectedDeleteOrders(prev=>
            e.target.checked
              ? [...new Set([...prev,o.id])]
              : prev.filter(id=>id!==o.id)
          )
         }
        />
       </td>
       <td>{o.order_number}</td>
       <td>{o.order_date}</td>
       <td>৳{o.sale_total}</td>
       <td>{o.courier_tracking_id||"অপেক্ষমাণ"}</td>
       <td>কুরিয়ারে আছে</td>
      </tr>
     )}
    </tbody>
   </table>
   {orders.filter(o=>o.status==="sent").length===0&&
    <p>Steadfast-এ পাঠানো কোনো পার্সেল নেই।</p>
   }
  </div>
</>}

{page==="Delivery"&&<>
  <h2>Delivery — সফলভাবে ডেলিভারি হয়েছে</h2>
  <div className="panel">
  <button
    className="btn"
    style={{background:"#b00020",color:"#fff"}}
    onClick={deleteSelectedOrders}
    disabled={busy||selectedDeleteOrders.length===0}
  >
    নির্বাচিত পার্সেল ডিলিট ({selectedDeleteOrders.length})
  </button>
</div>
  <div className="panel tablewrap">
   <table>
    <thead>
     <tr>
       <th>
  <input
    type="checkbox"
    style={{width:"18px"}}
    checked={
      orders.filter(o=>o.status==="sent").length>0 &&
      orders.filter(o=>o.status==="sent").every(o=>selectedDeleteOrders.includes(o.id))
    }
    onChange={e=>
      setSelectedDeleteOrders(prev=>
        e.target.checked
          ? [...new Set([
              ...prev,
              ...orders.filter(o=>o.status==="sent").map(o=>o.id)
            ])]
          : prev.filter(id=>
              !orders.some(o=>o.id===id&&o.status==="sent")
            )
      )
    }
  />
</th>
      <th>Order</th>
      <th>অর্ডারের তারিখ</th>
      <th>ডেলিভারির তারিখ</th>
      <th>বিক্রয়</th>
      <th>Status</th>
     </tr>
    </thead>
    <tbody>
     {orders.filter(o=>o.status==="delivered").map(o=>
      <tr key={o.id}>
        <td>
  <input
    type="checkbox"
    style={{width:"18px"}}
    checked={selectedDeleteOrders.includes(o.id)}
    onChange={e=>
      setSelectedDeleteOrders(prev=>
        e.target.checked
          ? [...new Set([...prev,o.id])]
          : prev.filter(id=>id!==o.id)
      )
    }
  />
</td>
       <td>{o.order_number}</td>
       <td>{o.order_date}</td>
       <td>{o.delivered_at?new Date(o.delivered_at).toLocaleDateString("bn-BD"):"-"}</td>
       <td>৳{o.sale_total}</td>
       <td>Delivered</td>
      </tr>
     )}
    </tbody>
   </table>
   {orders.filter(o=>o.status==="delivered").length===0&&
    <p>এখনো কোনো পার্সেল ডেলিভারি হয়নি।</p>
   }
  </div>
</>}

{page==="Pending Return"&&<>
  <h2>Pending Return — ফেরত আসছে</h2>
  <div className="panel tablewrap">
   <table>
    <thead>
     <tr>
      <th>Order</th>
      <th>অর্ডারের তারিখ</th>
      <th>রিটার্নের তারিখ</th>
      <th>বিক্রয়</th>
      <th>Status</th>
     </tr>
    </thead>
    <tbody>
     {orders.filter(o=>o.status==="pending_return").map(o=>
      <tr key={o.id}>
       <td>{o.order_number}</td>
       <td>{o.order_date}</td>
       <td>{o.returned_at?new Date(o.returned_at).toLocaleDateString("bn-BD"):"-"}</td>
       <td>৳{o.sale_total}</td>
       <td>ফেরত আসছে</td>
      </tr>
     )}
    </tbody>
   </table>
   {orders.filter(o=>o.status==="pending_return").length===0&&
    <p>কোনো Pending Return পার্সেল নেই।</p>
   }
  </div>
</>}

{page==="Return"&&<>
  <h2>Return — হাতে পাওয়া রিটার্ন পার্সেল</h2>
  <div className="panel tablewrap">
   <table>
    <thead>
     <tr>
      <th>Order</th>
      <th>অর্ডারের তারিখ</th>
      <th>রিটার্নের তারিখ</th>
      <th>বিক্রয়</th>
      <th>Status</th>
     </tr>
    </thead>
    <tbody>
     {orders.filter(o=>o.status==="return_received").map(o=>
      <tr key={o.id}>
       <td>{o.order_number}</td>
       <td>{o.order_date}</td>
       <td>{o.returned_at?new Date(o.returned_at).toLocaleDateString("bn-BD"):"-"}</td>
       <td>৳{o.sale_total}</td>
       <td>পার্সেল হাতে পাওয়া গেছে</td>
      </tr>
     )}
    </tbody>
   </table>
   {orders.filter(o=>o.status==="return_received").length===0&&
    <p>এখনো কোনো রিটার্ন পার্সেল হাতে পাওয়া যায়নি।</p>
   }
  </div>
</>}


   {page==="Factory Purchase"&&<>
    <h2>Factory Purchase List</h2>
    <p className="muted">এটি কেনার বাকি অর্ডারের তালিকা, স্টক হিসাব নয়।</p>
    <div className="panel tablewrap"><table><thead><tr><th>ডিজাইন</th><th>কালার</th><th>সাইজ</th><th>পরিমাণ</th></tr></thead><tbody>
     {Object.entries(grouped).map(([k,v])=><tr key={k}><td>{k.split(" / ")[0]}</td><td>{k.split(" / ")[1]}</td><td>{k.split(" / ")[2]}</td><td>{v}</td></tr>)}
    </tbody></table></div>
    <div className="panel"><h3>কেনা বাকি আইটেম</h3>
     {pendingItems.map(i=><p key={i.id}>{i.design_code} / {i.color} / {i.size} — {i.quantity} পিস <button className="btn" onClick={()=>markBought(i.id)}>কেনা হয়েছে</button></p>)}
    </div>
   </>}

   {page==="Accounts & Profit"&&<>
    <h2>Accounts & Profit</h2>
    <div className="cards">
     <div className="card"><small>Delivered Sales</small><div className="number">৳{sales.toLocaleString()}</div></div>
     <div className="card"><small>পণ্যের ক্রয়মূল্য</small><div className="number">৳{cogs.toLocaleString()}</div></div>
     <div className="card"><small>Delivered ও Returned কুরিয়ার/অন্যান্য খরচ</small><div className="number">৳{totalCost.toLocaleString()}</div></div>
     <div className="card"><small>মোট লাভ</small><div className="number">৳{profit.toLocaleString()}</div></div>
    </div>
    <p className="muted">Delivered বিক্রয় থেকে পণ্যের ক্রয়মূল্য এবং Delivered ও Returned পার্সেলের খরচ বাদ দিয়ে লাভ হিসাব করা হয়েছে।</p>
   </>}

   {page==="Customers"&&<>
    <h2>Customers</h2>
    <div className="panel tablewrap"><table><thead><tr><th>নাম</th><th>ফোন</th><th>ঠিকানা</th></tr></thead><tbody>
     {customers.map(c=><tr key={c.id}><td>{c.name}</td><td>{c.phone}</td><td>{c.address}</td></tr>)}
    </tbody></table></div>
   </>}
  </main>
 </div>
 </>;
}

createRoot(document.getElementById("root")).render(<App/>);
