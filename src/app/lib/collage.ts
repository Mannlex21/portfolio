// Mosaicos por particiones: el área se divide en filas y columnas anidadas.
// Cada imagen conserva su proporción, así que no hay recortes ni traslapes.

export type CollageNode =
	| { image: number; ratio: number }
	| { dir: "row" | "col"; children: CollageNode[]; a: number; b: number; ratio: number };

export const GAP = 12;

// El ancho de un nodo es lineal en su alto (ancho = a·alto + b) por los huecos.
export const widthCoefficients = (node: CollageNode) =>
	"image" in node ? { a: node.ratio, b: 0 } : { a: node.a, b: node.b };

function join(dir: "row" | "col", children: CollageNode[]): CollageNode {
	const parts = children.map(widthCoefficients);
	const gaps = GAP * (children.length - 1);
	if (dir === "row") {
		const a = parts.reduce((sum, p) => sum + p.a, 0);
		const b = parts.reduce((sum, p) => sum + p.b, gaps);
		return { dir, children, a, b, ratio: a };
	}
	const a = 1 / parts.reduce((sum, p) => sum + 1 / p.a, 0);
	const b = a * (parts.reduce((sum, p) => sum + p.b / p.a, 0) - gaps);
	return { dir, children, a, b, ratio: a };
}

// Todas las formas de partir la lista en 2 o más grupos consecutivos.
function groupings<T>(items: T[]): T[][][] {
	const result: T[][][] = [];
	for (let cuts = 1; cuts < 1 << (items.length - 1); cuts++) {
		const groups = [[items[0]]];
		for (let i = 1; i < items.length; i++) {
			if (cuts & (1 << (i - 1))) groups.push([items[i]]);
			else groups[groups.length - 1].push(items[i]);
		}
		result.push(groups);
	}
	return result;
}

function trees(leaves: CollageNode[], dir: "row" | "col"): CollageNode[] {
	if (leaves.length === 1) return leaves;
	const other = dir === "row" ? "col" : "row";
	return groupings(leaves).flatMap((groups) =>
		groups
			.reduce<CollageNode[][]>(
				(combos, group) =>
					combos.flatMap((combo) =>
						trees(group, other).map((tree) => [...combo, tree]),
					),
				[[]],
			)
			.map((children) => join(dir, children)),
	);
}

function permutations<T>(items: T[]): T[][] {
	if (items.length <= 1) return [items];
	return items.flatMap((item, i) =>
		permutations(items.filter((_, j) => j !== i)).map((rest) => [item, ...rest]),
	);
}

// Fracción del área total que ocupa cada imagen (sin contar huecos).
function areas(node: CollageNode, share = 1, out: number[] = []): number[] {
	if ("image" in node) out[node.image] = share;
	else {
		const weight = (c: CollageNode) =>
			node.dir === "row" ? c.ratio : 1 / c.ratio;
		const total = node.children.reduce((sum, c) => sum + weight(c), 0);
		for (const child of node.children)
			areas(child, (share * weight(child)) / total, out);
	}
	return out;
}

// La estructura sin las imágenes: dos mosaicos con la misma firma se ven iguales.
const signature = (node: CollageNode): string =>
	"image" in node ? "x" : `${node.dir}(${node.children.map(signature)})`;

function score(node: CollageNode, targetRatio: number) {
	const share = areas(node);
	const fill = Math.min(node.ratio / targetRatio, targetRatio / node.ratio);
	const mainIsLargest = share[0] / Math.max(...share);
	const smallest = Math.min(1, Math.min(...share) * share.length * 2);
	return 2 * fill + mainIsLargest + smallest;
}

// Margen de calidad que se cede a cambio de no repetir estructura.
const TOLERANCE = 0.6;

/**
 * Elige un mosaico para cada galería (lista de proporciones ancho/alto).
 * La primera imagen de cada lista es la principal.
 */
export function planCollages(
	galleries: number[][],
	targetRatio: number,
): (CollageNode | null)[] {
	const used = new Map<string, number>();

	return galleries.map((ratios) => {
		if (ratios.length === 0) return null;
		const leaves = ratios.map((ratio, image) => ({ image, ratio }));
		// Con muchas imágenes, permutar es demasiado costoso: se respeta el orden.
		const orders = leaves.length <= 5 ? permutations(leaves) : [leaves];
		const candidates = orders
			.flatMap((order) => [...trees(order, "row"), ...trees(order, "col")])
			.map((tree) => ({
				tree,
				key: signature(tree),
				score: score(tree, targetRatio),
			}))
			.sort((x, y) => y.score - x.score);

		const uses = (c: { key: string }) => used.get(c.key) ?? 0;
		const best = candidates
			.filter((c) => c.score >= candidates[0].score - TOLERANCE)
			.reduce((pick, c) => (uses(c) < uses(pick) ? c : pick));

		used.set(best.key, uses(best) + 1);
		return best.tree;
	});
}
