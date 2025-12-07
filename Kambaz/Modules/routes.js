import ModulesDao from "../Modules/dao.js";

export default function ModulesRoutes(app, db) {
  const dao = ModulesDao(db);

  // GET modules
  app.get("/api/courses/:cid/modules", async (req, res) => {
    const { cid } = req.params;
    const modules = await dao.findModulesForCourse(cid);
    res.json(modules);
  });

  // CREATE module
  app.post("/api/courses/:cid/modules", async (req, res) => {
    const { cid } = req.params;
    const newModule = await dao.createModule(cid, req.body);
    res.json(newModule);
  });

  // UPDATE module
  app.put("/api/courses/:cid/modules/:moduleId", async (req, res) => {
    const { cid, moduleId } = req.params;
    const updated = await dao.updateModule(cid, moduleId, req.body);
    res.json(updated);
  });

  // DELETE module
  app.delete("/api/courses/:cid/modules/:moduleId", async (req, res) => {
    const { cid, moduleId } = req.params;
    const status = await dao.deleteModule(cid, moduleId);
    res.json(status);
  });
}
