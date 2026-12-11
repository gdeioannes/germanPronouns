<script lang="ts">
	// A course's flag, drawn: Windows shows the emoji flags as two letters.
	import { learning } from '$lib/domain/learning';
	let { courseId, size = '1.5rem' }: { courseId: string; size?: string } = $props();
	const code = $derived(learning(courseId).code);
</script>

<span class="flag {code}" style:--s={size} aria-hidden="true"></span>

<style>
	.flag {
		display: inline-block;
		flex: none;
		width: var(--s);
		height: calc(var(--s) * 0.7);
		border-radius: 3px;
		box-shadow: 0 0 0 1px rgb(0 0 0 / 0.14);
	}
	.de {
		background: linear-gradient(#000 33.3%, #d00 33.3% 66.6%, #ffce00 66.6%);
	}
	.en {
		background:
			linear-gradient(#3c3b6e, #3c3b6e) 0 0 / 42% 54% no-repeat,
			repeating-linear-gradient(#b22234 0 7.7%, #fff 7.7% 15.4%);
	}
	.es {
		background: linear-gradient(#aa151b 25%, #f1bf00 25% 75%, #aa151b 75%);
	}
</style>
