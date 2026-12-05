const test = require("node:test");
const assert = require("node:assert/strict");
const routes = require("../src/routes/user.routes");
const { adminOnly } = require("../src/middlewear/auth.middlewear");
const { completeTask } = require("../src/controller/task.controller");
const Task = require("../src/models/task.model");

function response() {
    return {
        statusCode: 200,
        status(code) { this.statusCode = code; return this; },
        json(body) { this.body = body; return this; }
    };
}

test("user updates require the admin middleware", () => {
    const route = routes.stack.find((layer) => layer.route?.path === "/updateUser/:id").route;
    assert.ok(route.stack.some((layer) => layer.handle === adminOnly));
    const res = response();
    let nextCalled = false;
    adminOnly({ user: {}, role: "employee" }, res, () => { nextCalled = true; });
    assert.equal(res.statusCode, 403);
    assert.equal(nextCalled, false);
    adminOnly({ user: {}, role: "admin" }, response(), () => { nextCalled = true; });
    assert.equal(nextCalled, true);
});

test("task status response includes populated assigner and project", async (t) => {
    const original = Task.findOne;
    t.after(() => { Task.findOne = original; });
    const task = {
        status: "pending",
        statusHistory: [],
        async save() {},
        async populate(paths) {
            assert.deepEqual(paths.map((item) => item.path), ["assignedBy", "assignedTo", "project"]);
            this.assignedBy = { name: "Admin", email: "admin@example.com" };
            this.project = { name: "QA", status: "active" };
        }
    };
    Task.findOne = async () => task;
    const res = response();
    const req = { params: { id: "507f1f77bcf86cd799439011" }, userId: "employee" };
    await completeTask(req, response());
    assert.equal(task.status, "in-progress");
    assert.equal(task.statusHistory[0].status, "in-progress");
    await completeTask(req, res);
    assert.equal(res.statusCode, 200);
    assert.equal(res.body.data.status, "completed");
    assert.equal(res.body.data.statusHistory.length, 2);
    assert.equal(res.body.data.statusHistory[1].status, "completed");
    assert.equal(res.body.data.statusHistory[1].changedBy, "employee");
    assert.equal(res.body.data.assignedBy.name, "Admin");
    assert.equal(res.body.data.project.name, "QA");
});
