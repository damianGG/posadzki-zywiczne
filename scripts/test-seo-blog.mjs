undefined
const { projectsForGuide, guidesForProject } = await import("../lib/portfolio-guides.ts")
const scope = { city: "Kraków", categories: ["esd"] }
const project = (slug,location="Krakow, ul. Testowa",category="esd") =>
  ({slug,location,category,images:{main:"photo"}})
const before = [project("a"),project("b"),project("c")]
const after = [project("near","okolice Krakowa"),project("wrong","Kraków","przemysl"),
  {...project("hidden"),images:{main:""}},project("new"),...before]
assert.deepEqual(projectsForGuide(scope,before).map(p=>p.slug),["a","b","c"])
assert.deepEqual(projectsForGuide(scope,after).map(p=>p.slug),["new","a","b"])
assert.deepEqual(projectsForGuide(scope,[project("other","Krakówka")]),[])
assert.deepEqual(guidesForProject(project("new"),[
  {id:"general",portfolio:{categories:["esd"]}},
  {id:"other",portfolio:{...scope,city:"Sanok"}},
  {id:"local",portfolio:scope}
]).map(g=>g.id),["local","general"])
console.log("Portfolio: newest first, exact city, category, images and reverse links OK")
