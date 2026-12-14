import django.db.models.deletion
from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        (
            'monitoramento',
            '0010_localidade_municipio_novo_alter_localidade_descricao_and_more',
        ),
    ]

    operations = [
        migrations.RenameField(
            model_name='localidade',
            old_name='municipio',
            new_name='municipio_texto',
        ),
        migrations.RenameField(
            model_name='localidade',
            old_name='municipio_novo',
            new_name='municipio',
        ),
        migrations.AlterField(
            model_name='localidade',
            name='municipio',
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.PROTECT,
                related_name='localidades',
                to='monitoramento.municipio',
            ),
        ),
        migrations.RemoveField(
            model_name='localidade',
            name='municipio_texto',
        ),
    ]