export const generateRandomNumbers = () => {
	const array = [];
	for (let i = 0; i < 100; i++) {
		const randomNumbers = Math.floor(Math.random() * 100 + 1);
		array.push(randomNumbers);
	}
	return array;
};
