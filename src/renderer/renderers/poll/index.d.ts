/**
 * Interactive poll renderer. Author configuration stays in the document;
 * remote counts and voters are owned by the mounted renderer instance.
 * @param {string} classPrefix
 * @param {Record<string, any>} locale
 * @param {import('../../pollTypes.js').PollRendererConfig} [config]
 * @returns {import('@shelamkoff/rector-model/renderer/runtimeTypes.js').BlockRendererDefinition<import('@shelamkoff/rector-model/shared/blockDataTypes.js').PollBlock>}
 */
export function createPollRenderer(classPrefix: string, locale: Record<string, any>, config?: import("../../pollTypes.js").PollRendererConfig): import("@shelamkoff/rector-model/renderer/runtimeTypes.js").BlockRendererDefinition<import("@shelamkoff/rector-model/shared/blockDataTypes.js").PollBlock>;
