(() => {
  'use strict';
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const isFa = () => document.documentElement.lang === 'fa';
  const tr = (en, fa) => isFa() ? fa : en;
  function syncLanguageText(){ $$('[data-en][data-fa]').forEach(el => { el.textContent = isFa() ? el.dataset.fa : el.dataset.en; }); }
  document.addEventListener('zagros:translations-ready', syncLanguageText);
  syncLanguageText();
  const status = (el, message, bad=false) => { if (!el) return; el.textContent=message; el.classList.toggle('error',bad); };
  const configured = () => window.supabase && window.ZAGROS_SUPABASE_URL && window.ZAGROS_SUPABASE_ANON_KEY;
  if (!configured()) {
    status($('#poll-status'), 'Polls are not configured yet. The administrator must connect a Supabase project.', true);
    status($('#admin-status'), 'Add the Supabase project URL and anon key to supabase-config.js, then apply the supplied SQL schema.', true);
    if ($('#admin-login')) $('#admin-login').hidden = true;
    return;
  }
  const db = window.supabase.createClient(window.ZAGROS_SUPABASE_URL, window.ZAGROS_SUPABASE_ANON_KEY);
  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  async function ensureVoter() {
    const {data:{session}} = await db.auth.getSession();
    if (session) return session.user;
    const {data,error} = await db.auth.signInAnonymously();
    if (error) throw error;
    return data.user;
  }
  async function loadPublicPolls() {
    const host=$('#poll-list'); if (!host) return;
    try {
      await ensureVoter();
      const {data:polls,error}=await db.from('polls').select('*').eq('published',true).order('created_at',{ascending:false});
      if(error) throw error;
      if(!polls?.length){host.innerHTML='<p class="notice">'+tr('There are no active polls right now.','در حال حاضر نظرسنجی فعالی وجود ندارد.')+'</p>';status($('#poll-status'),tr('Poll service connected.','اتصال به سامانه نظرسنجی برقرار است.'));return;}
      const {data:{user}}=await db.auth.getUser();
      const {data:votes,error:voteErr}=await db.from('poll_votes').select('poll_id,option_index').eq('user_id',user.id);
      if(voteErr) throw voteErr;
      host.innerHTML='';
      for(const poll of polls){
        const options=Array.isArray(poll.options)?poll.options:[];
        const own=votes?.find(v=>v.poll_id===poll.id);
        const card=document.createElement('article');card.className='poll-card';
        const question=isFa() && poll.question_fa ? poll.question_fa : poll.question;
        let resultHTML='';
        if(poll.results_public){
          const {data:rows,error:resErr}=await db.from('poll_votes').select('option_index').eq('poll_id',poll.id);
          if(resErr && poll.results_public) throw resErr;
          const counts=options.map((_,i)=>(rows||[]).filter(v=>v.option_index===i).length);
          const total=counts.reduce((a,b)=>a+b,0);
          resultHTML='<div class="poll-results"><strong>'+tr('Results','نتایج')+' · '+total+' '+tr('votes','رأی')+'</strong>'+options.map((o,i)=>'<div class="poll-result"><div><span>'+escapeHTML(o)+'</span><b>'+counts[i]+' · '+(total?Math.round(counts[i]/total*100):0)+'%</b></div><div class="poll-track"><span style="width:'+(total?counts[i]/total*100:0)+'%"></span></div></div>').join('')+'</div>';
        }
        card.innerHTML='<h2>'+escapeHTML(question)+'</h2>'+(own && !poll.results_public?'<p>'+tr('Your vote has been recorded.','رأی شما ثبت شده است.')+'</p>':'')+'<form class="poll-vote-form"><fieldset><legend>'+tr('Choose one answer','یک پاسخ را انتخاب کنید')+'</legend>'+options.map((o,i)=>'<label class="poll-option"><input type="radio" name="choice" value="'+i+'" '+(own?.option_index===i?'checked':'')+' '+(own?'disabled':'')+' required><span>'+escapeHTML(o)+'</span></label>').join('')+'</fieldset><button class="btn primary" type="submit" '+(own?'disabled':'')+'>'+(own?tr('Vote recorded','رأی شما ثبت شده است'):tr('Submit vote','ثبت رأی'))+'</button></form>'+resultHTML;
        const form=$('form',card);
        form.addEventListener('submit',async e=>{
          e.preventDefault();const selected=$('input[name="choice"]:checked',form);if(!selected)return;
          const button=$('button',form);button.disabled=true;
          const {data:{user}}=await db.auth.getUser();
          const {error}=await db.from('poll_votes').insert({poll_id:poll.id,user_id:user.id,option_index:Number(selected.value)});
          if(error){status($('#poll-status'),error.code==='23505'?tr('You have already voted in this poll.','شما قبلاً در این نظرسنجی رأی داده‌اید.'):error.message,true);}
          else {status($('#poll-status'),tr('Your vote has been recorded.','رأی شما ثبت شد.'));await loadPublicPolls();}
        });
        host.append(card);
      }
      status($('#poll-status'),tr('Poll service connected.','اتصال به سامانه نظرسنجی برقرار است.'));
    } catch(error){console.error(error);status($('#poll-status'),tr('Could not load polls: ','بارگذاری نظرسنجی‌ها ناموفق بود: ')+error.message,true);}
  }
  const login=$('#admin-login-form');
  if(login) {
    const loginBox=$('#admin-login'), work=$('#admin-workspace'), adminStatus=$('#admin-status');
    async function checkAdmin(){
      const {data:{session}}=await db.auth.getSession();
      if(!session){loginBox.hidden=false;work.hidden=true;return;}
      const {data:profile,error}=await db.from('poll_admins').select('user_id').eq('user_id',session.user.id).maybeSingle();
      if(error||!profile){loginBox.hidden=false;work.hidden=true;status(adminStatus,tr('This account does not have administrator access.','این حساب دسترسی مدیریت ندارد.'),true);return;}
      loginBox.hidden=true;work.hidden=false;status(adminStatus,tr('Signed in as administrator.','با دسترسی مدیر وارد شده‌اید.'));
      loadAdminPolls();
    }
    login.addEventListener('submit',async e=>{e.preventDefault();const fd=new FormData(login);const {error}=await db.auth.signInWithPassword({email:fd.get('email'),password:fd.get('password')});if(error){status(adminStatus,error.message,true);return;}await checkAdmin();});
    $('#admin-signout')?.addEventListener('click',async()=>{await db.auth.signOut();await checkAdmin();});
    const fields=$('#option-fields');
    $('#add-option')?.addEventListener('click',()=>{const count=$$('input[name="option"]',fields).length;if(count>=8)return;const label=document.createElement('label');label.textContent='Option '+(count+1);const input=document.createElement('input');input.name='option';input.maxLength=160;input.required=true;label.append(input);fields.append(label);});
    $('#cancel-edit')?.addEventListener('click',()=>resetPollForm());
    $('#poll-create-form')?.addEventListener('submit',async e=>{
      e.preventDefault();const form=e.currentTarget,fd=new FormData(form);
      const question=String(fd.get('question')||'').trim();
      const options=fd.getAll('option').map(x=>String(x).trim()).filter(Boolean);
      if(options.length<2||new Set(options).size!==options.length){status(adminStatus,'Provide 2–8 distinct answer options.',true);return;}
      const payload={question,question_fa:String(fd.get('question_fa')||'').trim()||null,options,published:fd.has('published'),results_public:fd.has('results_public')};
      const id=fd.get('poll_id');const query=id?db.from('polls').update(payload).eq('id',id):db.from('polls').insert(payload);
      const {error}=await query;if(error){status(adminStatus,error.message,true);return;}
      status(adminStatus,'Poll saved.');resetPollForm();loadAdminPolls();
    });
    async function loadAdminPolls(){
      const host=$('#admin-poll-list');const {data,error}=await db.from('polls').select('*').order('created_at',{ascending:false});
      if(error){status(adminStatus,error.message,true);return;}
      host.innerHTML=(data||[]).map(p=>'<article class="poll-card"><h3>'+escapeHTML(p.question)+'</h3><p>'+(p.published?'Published':'Draft')+' · '+(p.results_public?'Results visible':'Results hidden')+'</p><div class="poll-admin-actions"><button class="btn" data-edit="'+p.id+'">Edit</button><button class="btn" data-toggle="'+p.id+'">'+(p.published?'Unpublish':'Publish')+'</button><button class="btn" data-delete="'+p.id+'">Delete</button></div></article>').join('')||'<p>No polls created yet.</p>';
      $$('[data-edit]',host).forEach(b=>b.addEventListener('click',()=>editPoll(data.find(p=>p.id===b.dataset.edit))));
      $$('[data-toggle]',host).forEach(b=>b.addEventListener('click',async()=>{const p=data.find(x=>x.id===b.dataset.toggle);const {error}=await db.from('polls').update({published:!p.published}).eq('id',p.id);if(error)status(adminStatus,error.message,true);else loadAdminPolls();}));
      $$('[data-delete]',host).forEach(b=>b.addEventListener('click',async()=>{if(!confirm('Delete this poll and its votes?'))return;const {error}=await db.from('polls').delete().eq('id',b.dataset.delete);if(error)status(adminStatus,error.message,true);else loadAdminPolls();}));
    }
    function resetPollForm(){const form=$('#poll-create-form');form.reset();form.elements.poll_id.value='';fields.innerHTML='<label>Option 1<input name="option" maxlength="160" required></label><label>Option 2<input name="option" maxlength="160" required></label>';$('#poll-form-heading').textContent='Create a poll';$('#cancel-edit').hidden=true;}
    function editPoll(p){const form=$('#poll-create-form');form.elements.poll_id.value=p.id;form.elements.question.value=p.question;form.elements.question_fa.value=p.question_fa||'';form.elements.published.checked=p.published;form.elements.results_public.checked=p.results_public;fields.innerHTML='';p.options.forEach((o,i)=>{const label=document.createElement('label');label.textContent='Option '+(i+1);const input=document.createElement('input');input.name='option';input.value=o;input.maxLength=160;input.required=true;label.append(input);fields.append(label);});$('#poll-form-heading').textContent='Edit poll';$('#cancel-edit').hidden=false;form.scrollIntoView({behavior:'smooth',block:'start'});}
    checkAdmin();
  }
  if($('#poll-list')) loadPublicPolls();
})();