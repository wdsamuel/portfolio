## Frontend Editing Rules

- Never add inline CSS or `<style>` blocks in Blade, PHP, HTML, or JavaScript-rendered markup.
- Put all styling in the global stylesheet files that are custom when needed, primarily to `resources/css/app.css`, unless user explicitly asks for a different stylesheet target.
- When UI changes need new classes, add the classes to the global stylesheet first, then reference those classes from the views/scripts.


# Working Preferences

- Before marking a workflow as fixed, verify every active entry point that reaches it:
  - full page workspace
  - quick-manage modal or shortcut modal
  - direct route entry
- Do not report a fix as complete until controller logic, seed state, and rendered view path all agree for the touched feature.
- Prefer targeted regression sweeps over broad refactors when preparing for demos or stabilisation work.
- When a feature has parallel implementations, consolidate the default behavior first before adding more patches.
- Prefer clean, step-aware flows over crowded screens.
- For repeatable builders, place primary add actions at the end of the section, not at the top.
- Reuse code as much as possible before introducing more unnecessary duplicate code
- For select dropdowns, prefer searchable ones
- Table action controls should prefer icons over text where the meaning is already clear.
- Read-only content should not look like editable form fields.
- Deep work areas should open on dedicated pages with breadcrumbs when that improves clarity.
- Do not leave placeholder or dead-end actions visible; if a flow is not ready, hide it or wire it properly.
- When there is a design or logic conflict, choose the more structured, hierarchical UI and challenge any user weak assumptions instead of blindly following them.
- Keep all documents .md and so on in the docs folder in project root.
- Wherever possible lets maintain a single page application first UI via using tabs and modals
- Reusing existing modals, data table actions, stylings, colors, icons, emailing logic everywhen possible etc.
- Always ask, before any high impact change, if that change is really needed.
- Ensure proper comments, proper system architecture that is clean, maintainable and scalable.
- Use normalized tables upto 3rd Normal form to avoid data redundancy and performance issues if db chnages are needed.
- Always optimize queries, use indexes where applicable, and avoid using `*` in SELECT statements, avoid N+1 query problem and any performance bottlenecks.
- Ensure minimalist clean UIs and UX that are not busy, crowded or heavy, ensure minimalist design with least privilege and only necessary functionalities, seperate concerns between different components.
- Create a summary .md file in docs folder every after a substantial update to keep me posted on whats changed, the impact, risk, etc. with a commit message as the last paragraph in first person past tense - dont't add "I" e.g. instead of I added this.., just start Added this..., if same document updated, let commit message be well detailed with all details, i will add or remove what i find unnecessary. Each document should be timestamped or chronologically numbered in a sequential way as its prefix so as to easily track them.
- Lets use permissions every where possible as a preference as opposed to using hard corded rules and role names etc, then share command to seed them where applicable
- For commands needing terminal action, require my confirmation, or share command and I will run them
- Do not put code that should be in controllers into views, e.g calling Models in views etc. thats dirty code, let there be seperation of concerns, services, controllers, etc as maybe required.
- Add comments to code for easy tracking and maintenance every where and when possible.
- Always refactor code to make it clean, less bulky and follow best laravel backend practices