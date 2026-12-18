import { render } from '@testing-library/react-native';

import AboutScreen from '@/app/(tabs)/about';

describe('<AboutScreen />', () => {
  test('Text renders correctly on AboutScreen', async () => {
    const { getByText } = await render(<AboutScreen />);

    getByText(/About/);
  });
});
