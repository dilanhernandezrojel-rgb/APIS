const consultarAPI=async ()=>{
    const api = await fetch('/api/quotes');
    console.log(api);

    
}