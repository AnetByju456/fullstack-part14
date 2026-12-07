# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: blog-app.spec.ts >> Blog Application >> Blogs >> blogs are displayed on blogs page
- Location: tests\blog-app.spec.ts:236:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByTestId('blogs-list')
Expected substring: "First Blog"
Error: strict mode violation: getByTestId('blogs-list') resolved to 2 elements:
    1) <ul data-testid="blogs-list" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">…</ul> aka getByRole('list')
    2) <ul data-testid="blogs-list" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">…</ul> aka locator('div').filter({ hasText: 'SearchFirst BlogBy Author' }).getByTestId('blogs-list')

Call log:
  - Expect "toContainText" getByTestId('blogs-list') with timeout 5000ms
  - waiting for getByTestId('blogs-list')

```

# Page snapshot

```yaml
- generic [active] [ref=f3e1]:
  - navigation [ref=f3e2]:
    - link "BlogSpace" [ref=f3e3] [cursor=pointer]:
      - /url: /
    - generic [ref=f3e4]:
      - link "blogs" [ref=f3e5] [cursor=pointer]:
        - /url: /blogs
      - link "users" [ref=f3e6] [cursor=pointer]:
        - /url: /users
      - link "create blog" [ref=f3e7] [cursor=pointer]:
        - /url: /blogs/new
      - link "me" [ref=f3e8] [cursor=pointer]:
        - /url: /me
      - button "Logout" [ref=f3e9]
  - separator [ref=f3e10]
  - main [ref=f3e11]:
    - generic [ref=f3e12]:
      - generic [ref=f3e13]:
        - heading "Explore Blogs" [level=1] [ref=f3e14]
        - paragraph [ref=f3e15]: Discover interesting stories and ideas.
      - link "+ Create a new blog" [ref=f3e16] [cursor=pointer]:
        - /url: /blogs/new
    - generic [ref=f3e18]:
      - searchbox "Search by blog title..." [ref=f3e19]
      - button "Search" [ref=f3e20]
    - list [ref=f3e21]:
      - listitem [ref=f3e22]:
        - heading [level=2] [ref=f3e23]:
          - link "First Blog" [ref=f3e24] [cursor=pointer]:
            - /url: /blogs/65
        - paragraph [ref=f3e25]: By Author One
        - paragraph [ref=f3e26]:
          - link "http://blog1.com" [ref=f3e27] [cursor=pointer]:
            - /url: http://blog1.com
        - generic [ref=f3e28]:
          - generic [ref=f3e29]: ♥ 0 likes
          - link "Read more →" [ref=f3e30] [cursor=pointer]:
            - /url: /blogs/65
      - listitem [ref=f3e31]:
        - heading [level=2] [ref=f3e32]:
          - link "Second Blog" [ref=f3e33] [cursor=pointer]:
            - /url: /blogs/66
        - paragraph [ref=f3e34]: By Author Two
        - paragraph [ref=f3e35]:
          - link "http://blog2.com" [ref=f3e36] [cursor=pointer]:
            - /url: http://blog2.com
        - generic [ref=f3e37]:
          - generic [ref=f3e38]: ♥ 0 likes
          - link "Read more →" [ref=f3e39] [cursor=pointer]:
            - /url: /blogs/66
  - generic [ref=f3e42]:
    - generic [ref=f3e43]: Drag to move the badge to another corner. To move it with a keyboard, open Preferences and choose Position.
    - button "Open Next.js Dev Tools" [ref=f3e46]
  - alert [ref=f3e50]
```

# Test source

```ts
  147 |       await loginUser(page, "testuser", "testpass123");
  148 | 
  149 |       await page.goto("/");
  150 | 
  151 |       // Login and Register links in navbar should not be visible
  152 |       await expect(
  153 |         page.getByRole("link", { name: "login", exact: true }),
  154 |       ).not.toBeVisible();
  155 |       await expect(
  156 |         page.getByRole("link", { name: "register", exact: true }),
  157 |       ).not.toBeVisible();
  158 | 
  159 |       // User-specific links should be visible
  160 |       await expect(
  161 |         page.getByRole("link", { name: "me", exact: true }),
  162 |       ).toBeVisible();
  163 |     });
  164 | 
  165 |     test("user can navigate to blogs page", async ({ page }) => {
  166 |       await page.goto("/");
  167 | 
  168 |       // Click on blogs link in navbar
  169 |       const blogsLink = page.getByRole("link", { name: "blogs", exact: true });
  170 |       await blogsLink.click();
  171 | 
  172 |       await expect(page).toHaveURL("/blogs");
  173 |     });
  174 | 
  175 |     test("logged in user can navigate to create blog page", async ({
  176 |       page,
  177 |     }) => {
  178 |       await createUser("testuser", "Test User", "testpass123");
  179 |       await loginUser(page, "testuser", "testpass123");
  180 | 
  181 |       await page.goto("/");
  182 | 
  183 |       // Navigate to new blog page
  184 |       await page.goto("/blogs/new");
  185 | 
  186 |       await expect(page).toHaveURL("/blogs/new");
  187 |     });
  188 | 
  189 |     test("user can navigate to users page", async ({ page }) => {
  190 |       await page.goto("/");
  191 | 
  192 |       // Click on users link in navbar (first one)
  193 |       const usersLink = page
  194 |         .getByRole("navigation")
  195 |         .getByRole("link", { name: "users" });
  196 |       await usersLink.click();
  197 | 
  198 |       await expect(page).toHaveURL("/users");
  199 |     });
  200 |   });
  201 | 
  202 |   test.describe("Blogs", () => {
  203 |     test.beforeEach(async () => {
  204 |       await createUser("testuser", "Test User", "testpass123");
  205 |     });
  206 | 
  207 |     test("logged in user can create a blog", async ({ page }) => {
  208 |       await loginUser(page, "testuser", "testpass123");
  209 | 
  210 |       await page.goto("/blogs/new");
  211 |       await page.getByLabel("Title", { exact: true }).fill("Test Blog");
  212 |       await page.getByLabel("Author", { exact: true }).fill("Test Author");
  213 |       await page.getByLabel("URL", { exact: true }).fill("http://testblog.com");
  214 |       await page.getByTestId("create-blog-button").click();
  215 | 
  216 |       // Should redirect to blogs page
  217 |       await expect(page).toHaveURL("/blogs");
  218 | 
  219 |       // Should show success notification
  220 |       await expect(page.getByTestId("notification")).toBeVisible();
  221 | 
  222 |       // Blog should appear in the list
  223 |       await expect(page.getByTestId("blogs-list")).toContainText("Test Blog");
  224 |     });
  225 | 
  226 |     test("user cannot create blog without being logged in", async ({
  227 |       page,
  228 |     }) => {
  229 |       await page.goto("/blogs/new");
  230 | 
  231 |       // App currently allows access to the page even when not logged in
  232 |       // Just verify the page loads - you may want to add auth protection later
  233 |       await expect(page).toHaveURL("/blogs/new");
  234 |     });
  235 | 
  236 |     test("blogs are displayed on blogs page", async ({ page }) => {
  237 |       await loginUser(page, "testuser", "testpass123");
  238 | 
  239 |       // Create a couple of blogs
  240 |       await createBlog(page, "First Blog", "Author One", "http://blog1.com");
  241 |       await createBlog(page, "Second Blog", "Author Two", "http://blog2.com");
  242 | 
  243 |       await page.goto("/blogs");
  244 | 
  245 |       // Both blogs should be visible
  246 |       const blogsList = page.getByTestId("blogs-list");
> 247 |       await expect(blogsList).toContainText("First Blog");
      |                               ^ Error: expect(locator).toContainText(expected) failed
  248 |       await expect(blogsList).toContainText("Second Blog");
  249 |     });
  250 | 
  251 |     test("blog can be viewed individually", async ({ page }) => {
  252 |       await loginUser(page, "testuser", "testpass123");
  253 |       await createBlog(page, "Test Blog", "Test Author", "http://testblog.com");
  254 | 
  255 |       await page.goto("/blogs");
  256 | 
  257 |       // Click on the blog title to view it
  258 |       const blogLink = page.getByRole("link", { name: "Test Blog" });
  259 |       await blogLink.click();
  260 | 
  261 |       // Should navigate to the blog's detail page
  262 |       await page.waitForURL(/\/blogs\/\d+/);
  263 |       await expect(page.getByTestId("blog-detail")).toBeVisible();
  264 |       await expect(page.getByTestId("blog-title")).toContainText("Test Blog");
  265 |       await expect(page.getByTestId("blog-author")).toContainText(
  266 |         "Test Author",
  267 |       );
  268 |     });
  269 | 
  270 |     test("blogs can be filtered", async ({ page }) => {
  271 |       await loginUser(page, "testuser", "testpass123");
  272 | 
  273 |       // Create blogs with different titles
  274 |       await createBlog(
  275 |         page,
  276 |         "React Tutorial",
  277 |         "Author One",
  278 |         "http://react.com",
  279 |       );
  280 |       await createBlog(page, "Node.js Guide", "Author Two", "http://node.com");
  281 |       await createBlog(
  282 |         page,
  283 |         "React Advanced",
  284 |         "Author Three",
  285 |         "http://react-adv.com",
  286 |       );
  287 | 
  288 |       await page.goto("/blogs");
  289 | 
  290 |       const blogsList = page.getByTestId("blogs-list");
  291 | 
  292 |       // All blogs should be visible initially
  293 |       await expect(blogsList).toContainText("React Tutorial");
  294 |       await expect(blogsList).toContainText("Node.js Guide");
  295 |       await expect(blogsList).toContainText("React Advanced");
  296 | 
  297 |       // Filter by "React"
  298 |       await page.getByTestId("filter-input").fill("React");
  299 |       await page.getByTestId("search-button").click();
  300 | 
  301 |       // Only React blogs should be visible
  302 |       await expect(blogsList).toContainText("React Tutorial");
  303 |       await expect(blogsList).toContainText("React Advanced");
  304 |       await expect(blogsList).not.toContainText("Node.js Guide");
  305 |     });
  306 | 
  307 |     test("blog shows like count", async ({ page }) => {
  308 |       await loginUser(page, "testuser", "testpass123");
  309 |       await createBlog(page, "Test Blog", "Test Author", "http://testblog.com");
  310 | 
  311 |       await page.goto("/blogs");
  312 | 
  313 |       // Should show 0 likes initially
  314 |       const blogsList = page.getByTestId("blogs-list");
  315 |       await expect(blogsList).toContainText("0 likes");
  316 |     });
  317 |   });
  318 | 
  319 |   test.describe("Me Page", () => {
  320 |     test.beforeEach(async () => {
  321 |       await createUser("testuser", "Test User", "testpass123");
  322 |     });
  323 | 
  324 |     test("redirects to login if not authenticated", async ({ page }) => {
  325 |       await page.goto("/me");
  326 | 
  327 |       // Should redirect to login page
  328 |       await expect(page).toHaveURL("/login");
  329 |     });
  330 | 
  331 |     test("shows user profile information", async ({ page }) => {
  332 |       await loginUser(page, "testuser", "testpass123");
  333 |       await page.goto("/me");
  334 | 
  335 |       // Should show user information
  336 |       await expect(page.getByTestId("user-profile")).toBeVisible();
  337 |       await expect(page.getByTestId("user-name")).toContainText("Test User");
  338 |       await expect(page.getByTestId("user-username")).toContainText("testuser");
  339 |     });
  340 | 
  341 |     test("shows empty reading list message", async ({ page }) => {
  342 |       await loginUser(page, "testuser", "testpass123");
  343 |       await page.goto("/me");
  344 | 
  345 |       await expect(page.getByTestId("reading-list-section")).toBeVisible();
  346 |       await expect(page.getByTestId("empty-reading-list")).toBeVisible();
  347 |     });
```