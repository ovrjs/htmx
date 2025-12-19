import { Layout } from "@/server/routes/layout";
import { Route } from "ovr";

export const page = Route.get("/", () => {
	return (
		<Layout>
			<main class="p-6">
				<h1 class="text-5xl">ovr + htmx</h1>

				<section class="my-6">
					<button
						hx-get={stream.url()}
						hx-swap="none"
						class="flex rounded-md bg-gray-900 px-3 py-2 text-sm text-gray-50 hover:opacity-90 active:scale-99"
					>
						Load
					</button>

					<div id="target" class="my-3 rounded-md border p-3">
						Target
					</div>
				</section>
			</main>
		</Layout>
	);
});

const delay = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export const stream = Route.get("/stream", async function* () {
	yield (
		<hx-partial hx-target="#target" hx-swap="innerHTML">
			Loading…
		</hx-partial>
	);

	await delay(300);

	yield (
		<hx-partial hx-target="#target" hx-swap="innerHTML">
			{new Date().toLocaleTimeString()}
		</hx-partial>
	);
});
