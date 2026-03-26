using Microsoft.EntityFrameworkCore;
using BACKEND.Data;
using BACKEND.Services;

var builder = WebApplication.CreateBuilder(args);

// Configuração do CORS para o Angular (Porta 4200 por padrão)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular",
        policy =>
        {
            policy.WithOrigins("http://localhost:4200")
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Injetar DbContext em memória
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseInMemoryDatabase("ProductsDb"));

// Injetar Serviços
builder.Services.AddScoped<IProductService, ProductService>();

var app = builder.Build();

// Configuração do pipeline HTTP
// Habilitar CORS antes de qualquer outro middleware que possa afetar a resposta
app.UseCors("AllowAngular");

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}
else
{
    app.UseHttpsRedirection();
}

app.UseAuthorization();

app.MapControllers();

app.Run();
