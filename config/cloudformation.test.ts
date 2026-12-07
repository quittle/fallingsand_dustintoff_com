import { CompositeEngine, TemplateFile } from "@aws/cloudformation-validate";

test("CloudFormation template validates", () => {
    const engine = new CompositeEngine();
    const result = engine.validateTemplate(
        new TemplateFile("config/cloudformation.yml"),
    );
    const failures = result.diagnostics.filter((d) => d.severity !== "INFO");
    for (const d of failures)
        console.log(`[${d.severity}] ${d.ruleId}: ${d.message}`);
    expect(failures).toEqual([]);
});
