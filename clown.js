'use strict';

const CLOWN_OPTION_COUNT = 3;

waitForTimelineReady();

function randInt(max) {
	return Math.floor(Math.random() * max);
}

async function waitForSeconds(seconds) {
	return new Promise((resolve, reject) => {
		setTimeout(resolve, 1000 * seconds);
	});
}

async function waitForTimelineReady() {
	while (true) {
		var timelineContainer = document.querySelector('div[aria-label="Timeline: Your Home Timeline"]');
		if (!timelineContainer) {
			// If the timeline is not ready, wait a second and then try again.
			await waitForSeconds(1);
			continue;
		}
		// Make the post.
		createClownPost(timelineContainer);
		break;
	}
	
}

function createClownPost(timelineContainer) {
	var clownPostContainer = document.createElement('div'),
		clownImageNum = randInt(CLOWN_OPTION_COUNT),
		clownImageURL = chrome.runtime.getURL(`images/clowns/clown${clownImageNum}.jpg`);

	clownPostContainer.innerHTML = `
		<img alt="An angry clown." draggable="true" src="${clownImageURL}" style="width: 100%; aspect-ratio: 4 / 3; object-fit: cover;" />`;

	timelineContainer.insertAdjacentElement('afterbegin', clownPostContainer);
}