function renderUsersList(users) {
    return `
    <ul>
        ${users
            .map((user) => `<li>${user.first_name} ${user.last_name || ''} - ${user.email}</li>`)
            .join('')}
    </ul>`;
}

module.exports = {
    renderUsersList,
};
