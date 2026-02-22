
/** Types */
import { IEventHooks } from '../types';

/** WeakMap to assign stable numeric IDs to EventTargets without mutating them */
const elementIds = new WeakMap<EventTarget, number>();
let _nextElementId = 0;

const getElementId = (element: EventTarget): number =>
{
	if(!elementIds.has(element))
	{
		elementIds.set(element, _nextElementId++);
	}

	return elementIds.get(element)!;
};

/** Build a unique key for a given hook ID + element + event type */
const buildKey = (id: string, element: EventTarget, eventType: string): string =>
{
	return `${id}:${getElementId(element)}:${eventType}`;
};

/** Resolve a selector string or EventTarget to an EventTarget */
const resolveElement = (selector: EventTarget | string): EventTarget =>
{
	return typeof selector === 'string'
		? document.querySelector(selector) as EventTarget
		: selector;
};

const getEvents = (events: Array<string> | string): Array<string> =>
{
	return Array.isArray(events) ? events : [events];
};

/** Active AbortControllers, keyed by hookKey */
const controllers = new Map<string, AbortController>();

/** Keys whose callbacks are temporarily paused */
const pausedKeys = new Set<string>();

/** Pub-sub subscriptions */
const subs: Record<string, Record<string, (...args: any[]) => void>> = {};

const eventHooks: IEventHooks = {};

/**
 * Attaches an event listener identified by `id`.
 * Re-registering the same id+element+event replaces the previous listener.
 */
eventHooks.listen = (selector, events, id, callback, options = {}): void =>
{
	const element = resolveElement(selector);
	const eventList = getEvents(events);

	eventList.forEach((eventType: string) =>
	{
		const key = buildKey(id, element, eventType);

		/* Abort any existing listener under the same key */
		controllers.get(key)?.abort();

		const controller = new AbortController();

		controllers.set(key, controller);

		const handler = (e: Event): void =>
		{
			if(pausedKeys.has(key)) return;

			callback(e);

			if(options.destroy === true)
			{
				controller.abort();
				controllers.delete(key);
				pausedKeys.delete(key);
			}
		};

		element.addEventListener(eventType, handler, {
			capture: true,
			...(options.options ?? {}),
			signal: controller.signal
		});
	});

	if(options.onAdd)
	{
		options.onAdd(element, eventList, id);
	}
};

/**
 * Removes an event listener by id.
 */
eventHooks.unlisten = (selector, events, id): void =>
{
	const element = resolveElement(selector);
	const eventList = getEvents(events);

	eventList.forEach((eventType: string) =>
	{
		const key = buildKey(id, element, eventType);

		controllers.get(key)?.abort();
		controllers.delete(key);
		pausedKeys.delete(key);
	});
};

/**
 * Temporarily pauses (state=false) or resumes (state=true) a listener without removing it.
 */
eventHooks.listenSetState = (selector, events, id, state = true): void =>
{
	const element = resolveElement(selector);
	const eventList = getEvents(events);

	eventList.forEach((eventType: string) =>
	{
		const key = buildKey(id, element, eventType);

		if(state)
		{
			pausedKeys.delete(key);
		} else {
			pausedKeys.add(key);
		}
	});
};

/**
 * Aborts and removes all active listeners. Used on SPA navigation.
 */
eventHooks.unlistenAll = (): void =>
{
	controllers.forEach((controller) => controller.abort());
	controllers.clear();
	pausedKeys.clear();
};

/**
 * Subscribes to a named pub-sub event.
 */
eventHooks.subscribe = (event, id, callback): void =>
{
	if(!subs[event]) subs[event] = {};

	subs[event][id] = callback;
};

/**
 * Unsubscribes from a named pub-sub event.
 */
eventHooks.unsubscribe = (event, id): void =>
{
	if(subs[event])
	{
		delete subs[event][id];
	}
};

/**
 * Triggers a named pub-sub event.
 */
eventHooks.trigger = (event, ...args): void =>
{
	if(subs[event])
	{
		Object.values(subs[event]).forEach((fn) =>
		{
			if(typeof fn === 'function') fn(...args);
		});
	}
};

export {
	eventHooks
};
