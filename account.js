(function () {
  'use strict';
  const enabled = document.querySelector('meta[name="eachveya-preview-account"]')?.content === 'enabled';
  const demoContacts = { phone: '+8610000000001', email: 'learner1@example.test' };

  function demoMethod(contact) {
    if (/^learner[1-9]\d{0,2}@example\.test$/i.test(contact)) return 'email';
    if (/^\+8610000000[0-9]{3}$/.test(contact)) return 'sms';
    return null;
  }

  async function request(path, body, owner) {
    const options = { credentials: 'same-origin', headers: {}, signal: AbortSignal.timeout(15_000) };
    if (owner) options.headers['X-EachVeya-Account'] = owner;
    if (body !== undefined) {
      options.method = 'POST';
      options.headers['Content-Type'] = 'application/json';
      options.headers['X-EachVeya-Request'] = 'web-v1';
      options.body = JSON.stringify(body);
    }
    const response = await fetch(path, options);
    const value = await response.json().catch(() => ({}));
    if (!response.ok) throw Object.assign(new Error(value.error || 'unavailable'), { status: response.status });
    return value;
  }

  // A tab can recover pending practice only after the server confirms its owner.
  function practiceDraft(owner) {
    const key = 'eachveya.pending.v1.' + owner;
    return {
      save(revision, study) {
        try {
          sessionStorage.setItem(key, JSON.stringify({owner, revision, study}));
          return true;
        } catch { return false; }
      },
      read() {
        let raw;
        try { raw = sessionStorage.getItem(key); } catch { return null; }
        if (!raw) return null;
        const draft = JSON.parse(raw);
        if (draft.owner !== owner || !Number.isSafeInteger(draft.revision) || draft.revision < 0 || !draft.study)
          throw Error('invalid_draft');
        return draft;
      },
      quarantine() {
        const raw=sessionStorage.getItem(key);
        if (raw !== null) sessionStorage.setItem(key+'.isolated.'+Date.now(),raw);
        sessionStorage.removeItem(key);
      },
      clear() { try { sessionStorage.removeItem(key); } catch { /* storage disabled */ } }
    };
  }

  // Never persist account data under the guest storage key.
  function space(initial,onChange) {
    let {owner,revision,value,changed}=initial;
    let last=JSON.stringify(value), sending=null, issue='';
    const dirty=()=>last!==JSON.stringify(value);
    function flush(){
      if(sending) return sending;
      if(!dirty() || issue==='space_changed') return;
      issue='';
      sending=(async()=>{
        while(dirty()){
          const payload=value;
          const response=await request('/api/space',{revision,value:payload},owner);
          if(response.owner!==owner || !Number.isSafeInteger(response.revision) || response.revision<revision) throw Error('account_changed');
          last=JSON.stringify(payload);
          revision=response.revision;
          changed=response.changed;
        }
      })().catch(error=>{issue=error.message;}).finally(()=>{
        sending=null;
        onChange();
      });
      onChange();
      return sending;
    }
    return {
      get revision(){return revision;},get value(){return value;},get issue(){return issue;},get changed(){return changed;},
      get busy(){return Boolean(sending)||dirty();},flush,
      update(changes) {
        const next={...value,...changes};
        if(new TextEncoder().encode(JSON.stringify(next)).length>500000) throw Error('词书容量已满 / Word book storage full');
        value=next;
        void flush();
        onChange();
      }
    };
  }


  globalThis.EachVeyaAccount = { practiceDraft, space, enabled, demoContacts, demoMethod, request };
})();
