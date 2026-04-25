import { test, expect } from "@playwright/test";
import { runSteps } from "passmark";

test("Hoppscotch can send a public GET API request", async ({ page }) => {
  test.setTimeout(120000);

  await runSteps({
    page,
    userFlow: "Use Hoppscotch to send a public GET API request and verify the JSON response",
    steps: [
      { description: "Go to https://hoppscotch.io" },
      { description: "Open the REST API request builder" },
      { description: "Set the HTTP method to GET" },
      {
        description:
          "Enter https://jsonplaceholder.typicode.com/posts/1 into the request URL field"
      },
      { description: "Click the Send button" }
    ],
    assertions: [
      { assertion: "The API response is successful" },
      { assertion: "The response contains JSON data with a title field" }
    ],
    test,
    expect
  });
});
