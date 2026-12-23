export const invalidUsers = [
    { name: 'locked out user', username: 'locked_out_user', password: 'secret_sauce', error: 'Epic sadface: Sorry, this user has been locked out.' },
    { name: 'wrong password', username: 'standard_user', password: 'wrong_password', error: 'Epic sadface: Username and password do not match any user in this service' },
    { name: 'empty username', username: '', password: 'secret_sauce', error: 'Epic sadface: Username is required' },
    { name: 'empty password', username: 'standard_user', password: '', error: 'Epic sadface: Password is required' },
];

export const checkoutErrors = [
    { name: 'empty first name', firstName: '', lastName: 'Alim', zip: '75063', error: 'Error: First Name is required' },
    { name: 'empty last name', firstName: 'MD', lastName: '', zip: '75063', error: 'Error: Last Name is required' },
    { name: 'empty zip', firstName: 'MD', lastName: 'Alim', zip: '', error: 'Error: Postal Code is required' },
];

export const sortOptions = [
    { name: 'price low to high', value: 'lohi' },
    { name: 'price high to low', value: 'hilo' },
    { name: 'name A to Z', value: 'az' },
    { name: 'name Z to A', value: 'za' },
];