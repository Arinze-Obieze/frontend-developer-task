import {
  buildProductsQueryString,
  parseProductsSearchParams,
} from "./search-params";

describe("search params utilities", () => {
  it("parses invalid page values safely", () => {
    expect(
      parseProductsSearchParams({
        page: "0",
        q: "phone",
        category: "smartphones",
      }),
    ).toEqual({
      page: 1,
      pageSize: 20,
      query: "phone",
      category: "smartphones",
    });
  });

  it("builds shareable URLs without empty params", () => {
    expect(
      buildProductsQueryString({
        page: 3,
        query: "airpods",
        category: "",
      }),
    ).toBe("page=3&q=airpods");
  });
});
