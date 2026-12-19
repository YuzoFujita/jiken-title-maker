const chai = require("chai");
const chaiHttp = require("chai-http");
const app = require("../server");
chai.use(chaiHttp);
const expect = chai.expect;

describe("GET /api/words", () => {
  it("should return status 200", async () => {
    const res = await chai.request(app).get("/api/words");
    expect(res).to.have.status(200);
    expect(res.body).to.be.an("array");
  });
});

describe("POST /api/entries", () => {
  it("should return status 400 when pen_name is nothing", async () => {
    const res = await chai
      .request(app)
      .post("/api/entries")
      .send({ pen_name: " ", word_ids: [1] });
    expect(res).to.have.status(400);
    expect(res.body).to.be.an("object");
  });
});
