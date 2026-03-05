import type { ToolMeta } from '@/registry/toolRegistry';

/**
 * 模糊搜索结果接口
 * Fuzzy search result interface
 */
interface FuzzyResult {
    /** 工具元数据 / Tool metadata */
    tool: ToolMeta;
    /** 匹配得分 / Match score */
    score: number;
}

/**
 * 模糊匹配单个字符串
 * Fuzzy match a single string against query
 *
 * Time: O(Q×S) Q=query长度, S=source长度
 * Space: O(1)
 *
 * @param query - 搜索词 / Search query
 * @param source - 目标字符串 / Target string
 * @returns 匹配得分 (0=不匹配) / Match score (0=no match)
 */
function fuzzyMatchScore(query: string, source: string): number {
    const q = query.toLowerCase();
    const s = source.toLowerCase();

    // 完全包含的额外加分 / Bonus for substring match
    if (s.includes(q)) {
        return 2.0;
    }

    // 逐字符模糊匹配 / Character-by-character fuzzy match
    let qi = 0;
    let score = 0;
    let consecutiveBonus = 0;

    for (let si = 0; si < s.length && qi < q.length; si++) {
        if (s[si] === q[qi]) {
            qi++;
            consecutiveBonus++;
            // 连续匹配加分 / Consecutive match bonus
            score += 0.1 + consecutiveBonus * 0.05;
        } else {
            consecutiveBonus = 0;
        }
    }

    // 所有查询字符都匹配到了 / All query chars matched
    return qi === q.length ? score : 0;
}

/**
 * 对工具列表执行模糊搜索
 * Perform fuzzy search on tool list
 *
 * 搜索权重 / Search weights:
 * - 工具名 (name): 1.0
 * - 工具描述 (description): 0.5
 * - 关键词 (keywords): 0.8
 * - 分类名 (category): 0.3
 *
 * Time: O(N×M) N=工具数, M=平均字符串长度
 * Space: O(N)
 *
 * @param query - 搜索词 / Search query
 * @param toolList - 工具列表 / Tool list
 * @param maxResults - 最大结果数 / Max results (default 10)
 * @returns 排序后的匹配工具 / Sorted matching tools
 */
export function fuzzySearch(
    query: string,
    toolList: ToolMeta[],
    maxResults = 10,
): ToolMeta[] {
    if (!query.trim()) return [];

    const results: FuzzyResult[] = [];

    for (const tool of toolList) {
        let totalScore = 0;

        // 工具名权重 1.0 / Name weight 1.0
        totalScore += fuzzyMatchScore(query, tool.name) * 1.0;

        // 描述权重 0.5 / Description weight 0.5
        totalScore += fuzzyMatchScore(query, tool.description) * 0.5;

        // 分类权重 0.3 / Category weight 0.3
        totalScore += fuzzyMatchScore(query, tool.category) * 0.3;

        // 关键词权重 0.8 / Keywords weight 0.8
        for (const kw of tool.keywords) {
            const kwScore = fuzzyMatchScore(query, kw);
            if (kwScore > 0) {
                totalScore += kwScore * 0.8;
                break; // 只取最佳关键词匹配 / Only best keyword match
            }
        }

        if (totalScore > 0) {
            results.push({ tool, score: totalScore });
        }
    }

    // 按得分降序排列 / Sort by score descending
    results.sort((a, b) => b.score - a.score);

    return results.slice(0, maxResults).map((r) => r.tool);
}
