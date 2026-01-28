export default{
    name: 'reg',
    title: 'Registration',
    type: 'document',
    fields: [
        {
            name: 'name',
            description : 'Enter the name of the registration',
            type: 'string',
            title: 'Name',
            validation: Rule => Rule.required().error('Registration name is required')
        },
        {
            name: 'regNo',
            title: 'Registration Number',
            type: 'number',
            validation: Rule => Rule.required().error('Registration number is required')
        }
    ]
};