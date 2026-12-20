// Browser observations model one request or context lifetime. The download
// builds the same setup against EF with SQLite, Hibernate with H2 or Spring MVC.
const inputs=[[3,8],[8,8],[0,7],[10,7],[1,5]]
const efImports=`using Microsoft.EntityFrameworkCore;
using System.Linq;
using System;`
export const efTypes=`class Trip {
    public int Id {get;set;}
    public int Limit {get;set;}
    public List<Ticket> Tickets {get;} = new();
}
class Ticket {
    public int Id {get;set;}
    public int Party {get;set;}
    public int Version {get;set;}
    public int TripId {get;set;}
    public Trip Trip {get;set;} = null!;
}
class Harbor : DbContext {
    public DbSet<Trip> Trips => Set<Trip>();
    public DbSet<Ticket> Tickets => Set<Ticket>();
    protected override void OnConfiguring(DbContextOptionsBuilder options) =>
        options.UseSqlite("Data Source=:memory:");
    protected override void OnModelCreating(ModelBuilder b) =>
        b.Entity<Ticket>().Property(t=>t.Version).IsConcurrencyToken();
    public Harbor(){
        Database.OpenConnection();
        Database.EnsureCreated();
    }
}`
const ef=(j,i)=>{
 const [n,cap]=inputs[i]
 const setup=`using var db = new Harbor();
var trip = new Trip{Limit=${cap}};
db.Trips.Add(trip);
db.SaveChanges();
var ticket = new Ticket{Trip=trip,Party=${n},Version=1};`
 const add="db.Tickets.Add(ticket);"
 const save=add+"\nvar written=db.SaveChanges();"
 const lab=(idea,code,extra,...parts)=>({idea,setup:setup+"\n"+code,values:{"ticket.Party":n,"trip.Limit":cap,...extra},parts})
 const count="db.Tickets.Count()",local="db.Tickets.Local.Count",dirty="db.ChangeTracker.HasChanges()"
 if(j===0)return lab("Constructing an object does not register it in the context. The trip is saved but its new ticket is still detached.","",
 {[count]:0,"db.Trips.Count()":1,"ticket.Id":0,[dirty]:false},
 ["Trips already persisted","db.Trips.Count()"],["Stored tickets",count],["Current key on the new ticket","ticket.Id"],["Whether the tracker has unsaved changes",dirty])
 if(j===1)return lab("Add makes the ticket visible in Local. A query over DbSet still reads only stored rows until SaveChanges.",add,
 {[count]:0,[local]:1,[dirty]:true,"db.Entry(ticket).State == EntityState.Added":true},
 ["Tickets in the local view",local],["Rows returned by a database count",count],["Whether the ticket is Added","db.Entry(ticket).State == EntityState.Added"],["Local rows minus stored rows",local+" - "+count])
 if(j===2)return lab("SaveChanges writes pending entries and marks them unchanged. Calling it again without editing normally writes zero rows.",save+"\nvar second=db.SaveChanges();",
 {written:1,second:0,[count]:1,[dirty]:false},
 ["Entries written on the first call","written"],["Entries written on the second call","second"],["Stored tickets",count],["Whether edits remain",dirty])
 if(j===3)return lab("One context maintains an identity map. A key lookup returns the tracked instance. A no-tracking query materializes another object.",
 save+"\nvar same=db.Tickets.Find(ticket.Id);\nvar copy=db.Tickets.AsNoTracking().Single();",
 {"ReferenceEquals(ticket,same)":true,"ReferenceEquals(ticket,copy)":false,"copy.Party":n,"db.ChangeTracker.Entries().Count()":2},
 ["Whether Find reused the original","ReferenceEquals(ticket,same)"],["Whether the detached copy is identical by reference","ReferenceEquals(ticket,copy)"],["Tracked entries including trip","db.ChangeTracker.Entries().Count()"],["Passenger count on the copy","copy.Party"])
 if(j===4)return lab("An in-memory SQLite database lasts while its connection remains open. Separate contexts here open independent connections.",
 save+"\nusing var other=new Harbor();",
 {"db.Database.IsSqlite()":true,"db.Database.CanConnect()":true,[count]:1,"other.Tickets.Count()":0},
 ["Whether the selected provider is SQLite","db.Database.IsSqlite()"],["Connection health","db.Database.CanConnect()"],["Stored rows on the separate connection","other.Tickets.Count()"],["Difference in ticket totals",count+" - other.Tickets.Count()"])
 if(j===5)return lab("The ticket has the foreign key. Relationship fixup also connects both navigations. Sum passengers across tickets rather than counting ticket objects.",
 save+"\ndb.Tickets.Add(new Ticket{Trip=trip,Party=2});\ndb.SaveChanges();",
 {"ticket.TripId == trip.Id":true,"trip.Tickets.Count":2,"trip.Tickets.Sum(t=>t.Party)":n+2},
 ["Whether the foreign key matches","ticket.TripId == trip.Id"],["Related tickets","trip.Tickets.Count"],["Total passengers","trip.Tickets.Sum(t=>t.Party)"],["Signed remaining capacity","trip.Limit - trip.Tickets.Sum(t=>t.Party)"])
 if(j===6)return lab("Inspect model metadata before planning a migration. EnsureCreated builds a fresh schema but does not record migrations. The exercise examines an empty migration history.",
 'var entity=db.Model.FindEntityType(typeof(Ticket))!;\nvar key=entity.FindPrimaryKey()!;',
 {"entity.GetProperties().Count()":4,"key.Properties.Count":1,"db.Database.GetAppliedMigrations().Count()":0,'entity.FindProperty("Version")!.IsConcurrencyToken':true},
 ["Number of mapped ticket properties","entity.GetProperties().Count()"],["Columns in the primary key","key.Properties.Count"],["Applied migrations","db.Database.GetAppliedMigrations().Count()"],["Whether Version guards writes",'entity.FindProperty("Version")!.IsConcurrencyToken'])
 if(j===7)return lab("ToQueryString inspects the generated query. A filter translates to WHERE. Only materializing the query reads results. Exclude empty and overbooked groups.",
 save+'\nvar limit=trip.Limit;\nvar query=db.Tickets.Where(t=>t.Party>0 && t.Party<=limit);\nvar sql=query.ToQueryString();',
 {'sql.Contains("WHERE")':true,"query.Count()":+(n>0&&n<=cap),"query.Sum(t=>t.Party)":n<=cap?n:0,[count]:1},
 ["Whether a WHERE clause was generated",'sql.Contains("WHERE")'],["Matching tickets","query.Count()"],["Passengers accepted by the filter","query.Sum(t=>t.Party)"],["Rows filtered out",count+" - query.Count()"])
 if(j===8)return lab("ExecuteUpdate bypasses the tracker. A changed concurrency token makes the next SaveChanges conflict. Reload before deciding whether to retry.",
 save+`
db.Tickets.ExecuteUpdate(s=>s.SetProperty(t=>t.Version,2));
ticket.Party++;
bool conflict=false;
try { db.SaveChanges(); } catch(DbUpdateConcurrencyException){ conflict=true; }
int attempted=ticket.Party;
db.Entry(ticket).Reload();`,
 {conflict:true,attempted:n+1,"ticket.Version":2},
 ["Whether the write conflicted","conflict"],["Attempted total","attempted"],["Reloaded passengers","ticket.Party"],["Reloaded version","ticket.Version"])
 const ok=n>0&&n<=cap
 return lab("Keep a single reservation decision inside a transaction. Rollback changes storage but does not automatically clear the tracker. Clear it before reading the final totals.",
 `using var tx=db.Database.BeginTransaction();
db.Tickets.Add(ticket);
db.SaveChanges();
bool accepted=ticket.Party>0 && ticket.Party<=trip.Limit;
if(accepted)tx.Commit();else tx.Rollback();
db.ChangeTracker.Clear();
int used=db.Tickets.Sum(t=>t.Party);`,
 {accepted:ok,used:ok?n:0,[count]:+ok},
 ["Decision","accepted"],["Persisted ticket count",count],["Passengers actually stored","used"],["Remaining seats","trip.Limit - used"])
}


const hibernateImports=`import org.hibernate.*;
import org.hibernate.cfg.Configuration;
import jakarta.persistence.*;
import java.util.*;
public class Main {
 @Entity(name="Trip")
 public static class Trip {
   @Id @GeneratedValue public Long id;
   public int capacity;
   public Trip(){}
   public int getCapacity(){return capacity;}
 }
 @Entity(name="Ticket")
 public static class Ticket {
   @Id @GeneratedValue public Long id;
   public int party;
   @ManyToOne(fetch=FetchType.LAZY) public Trip trip;
   public Ticket(){}
 }
 static final SessionFactory factory=new Configuration()
     .addAnnotatedClass(Trip.class).addAnnotatedClass(Ticket.class)
     .setProperty("hibernate.connection.url","jdbc:h2:mem:lab;DB_CLOSE_DELAY=-1")
     .setProperty("hibernate.hbm2ddl.auto","create-drop")
     .setProperty("hibernate.generate_statistics","true").buildSessionFactory();
 static Session fresh(){
   try(Session clear=factory.openSession()){
     clear.beginTransaction();
     clear.createMutationQuery("delete from Ticket").executeUpdate();
     clear.createMutationQuery("delete from Trip").executeUpdate();
     clear.getTransaction().commit();
   }
   factory.getStatistics().clear();
   return factory.openSession();
 }
 static int count(Session s){
   return s.createSelectionQuery("select count(t) from Ticket t",Long.class).getSingleResult().intValue();
 }`
function hibernate(j,i){
 const [n,cap]=inputs[i]
 const make=`Session session=fresh();
var tx=session.beginTransaction();
Trip trip=new Trip(); trip.capacity=${cap};
Ticket ticket=new Ticket(); ticket.party=${n};`
 const save="session.persist(trip);\nticket.trip=trip;\nsession.persist(ticket);"
 const flush=save+"\nsession.flush();"
 const lab=(idea,code,extra,...parts)=>({idea,setup:make+"\n"+code,values:{"ticket.party":n,"trip.capacity":cap,...extra},parts})
 if(j===0)return lab("An entity is an ordinary object until it is attached to a persistence context. Tickets begin with a null generated identifier.","",
 {"ticket.id == null":true,"session.contains(ticket)":false,"count(session)":0},
 ["Whether the ticket lacks an id","ticket.id == null"],["Whether the ticket is managed","session.contains(ticket)"],["Tickets in storage","count(session)"],["Requested passenger total","ticket.party"])
 if(j===1)return lab("The generated key identifies the stored row. Two lookups in one context share one object. Clearing the context separates identity from value equality.",
 flush+"\nTicket same=session.find(Ticket.class,ticket.id);\nsession.clear();\nTicket copy=session.find(Ticket.class,ticket.id);",
 {"ticket.id != null":true,"ticket == same":true,"ticket == copy":false,"copy.party":n},
 ["Whether a key was assigned","ticket.id != null"],["Identity before clear","ticket == same"],["Identity after clear","ticket == copy"],["Count in the new instance","copy.party"])
 if(j===2)return lab("Metadata comes from classes registered with the factory. Inspect the identifier and relationship independently from database contents.",
 "var model=factory.getMetamodel();\nvar type=model.entity(Ticket.class);",
 {"model.getEntities().size()":2,"type.getAttributes().size()":3,'type.getAttribute("trip").isAssociation()':true,"type.hasSingleIdAttribute()":true},
 ["Registered entities","model.getEntities().size()"],["Ticket attributes","type.getAttributes().size()"],["Whether trip is an association",'type.getAttribute("trip").isAssociation()'],["Whether the key has one attribute","type.hasSingleIdAttribute()"])
 if(j===3)return lab("With the generated sequence in this H2 lab, persist schedules inserts. Flush writes them without committing. Inspect entity insert counts rather than sequence allocation queries.",
 save+"\nvar stats=factory.getStatistics();\nlong before=stats.getEntityInsertCount();\nsession.flush();\nlong after=stats.getEntityInsertCount();",
 {before:0,after:2,"session.contains(ticket)":true,"tx.isActive()":true},
 ["Inserts before flush","before"],["Inserts completed during flush","after - before"],["Is the ticket managed?","session.contains(ticket)"],["Whether the transaction remains open","tx.isActive()"])
 if(j===4)return lab("Commit makes a write visible to the next session. Closing a session detaches its objects. A new session can look up the same key.",
 save+"\ntx.commit(); session.close();\nSession next=factory.openSession();\nTicket found=next.find(Ticket.class,ticket.id);",
 {"session.isOpen()":false,"next.contains(ticket)":false,"next.contains(found)":true,"found.party":n},
 ["Whether the original session is open","session.isOpen()"],["Does the next session manage the old instance?","next.contains(ticket)"],["Is the found object managed?","next.contains(found)"],["Persisted party","found.party"])
 if(j===5)return lab("The many-to-one field on Ticket owns the foreign key. Save a second child with the same parent. Count the tickets and sum their passengers separately.",
 save+"\nTicket extra=new Ticket(); extra.party=2; extra.trip=trip;\nsession.persist(extra); session.flush();",
 {"ticket.trip == extra.trip":true,"extra.party":2,"count(session)":2},
 ["Whether both tickets share their parent","ticket.trip == extra.trip"],["Stored child count","count(session)"],["Passengers on both tickets","ticket.party + extra.party"],["Signed remaining places","trip.capacity - ticket.party - extra.party"])
 if(j===6)return lab("A lazy association may be a proxy after clearing the context. Calling its getter while the session is open initializes it. Observe the extra query.",
 flush+"\nsession.clear();\nTicket row=session.find(Ticket.class,ticket.id);\nboolean cold=Hibernate.isInitialized(row.trip);\nlong start=factory.getStatistics().getPrepareStatementCount();\nint seats=row.trip.getCapacity();\nlong end=factory.getStatistics().getPrepareStatementCount();",
 {cold:false,seats:cap,"Hibernate.isInitialized(row.trip)":true,"end - start":1},
 ["Was the relation initialized before the getter?","cold"],["Loaded capacity","seats"],["Is it initialized now?","Hibernate.isInitialized(row.trip)"],["Extra statements triggered by the getter","end - start"])
 if(j===7)return lab("Join fetch loads the ticket and parent together. Reset the counters after seeding. Bound statements while reading the result and accessing its parent.",
 flush+`
session.clear(); factory.getStatistics().clear();
var rows=session.createSelectionQuery("select t from Ticket t join fetch t.trip",Ticket.class).list();
int seats=rows.get(0).trip.getCapacity();
var stats=factory.getStatistics();`,
 {"rows.size()":1,seats:cap,"stats.getPrepareStatementCount()":1,"stats.getEntityLoadCount()":2},
 ["Rows returned","rows.size()"],["Parent capacity","seats"],["SQL statements after reset","stats.getPrepareStatementCount()"],["Materialized entities","stats.getEntityLoadCount()"])
 if(j===8)return lab("A rollback reverses uncommitted changes even after flush. Use a separate session to verify the result after rollback.",
 flush+"\nint pending=count(session);\ntx.rollback();\nSession next=factory.openSession();",
 {pending:1,"count(next)":0,"tx.isActive()":false},
 ["Rows visible before rollback","pending"],["Rows visible afterward","count(next)"],["Rows reversed","pending - count(next)"],["Whether the transaction is still active","tx.isActive()"])
 const ok=n>0&&n<=cap
 return lab("An atomic sale must either store both related rows or neither. After the decision, inspect results from a fresh session.",
 flush+`
boolean ok=ticket.party>0 && ticket.party<=trip.capacity;
if(ok)tx.commit();else tx.rollback();
Session next=factory.openSession();
long trips=next.createSelectionQuery("select count(t) from Trip t",Long.class).getSingleResult();`,
 {ok,trips:+ok,"count(next)":+ok},
 ["Whether to accept","ok"],["Trips stored","trips"],["Ticket rows stored","count(next)"],["Number of stored passengers","ticket.party * count(next)"])
}


const springImports=`import org.springframework.boot.*;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.*;
import com.fasterxml.jackson.databind.ObjectMapper;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
@SpringBootConfiguration
public class Main {
 record Capacity(int seats){}
 record Receipt(int free,boolean fits){}
 record Party(int count){}
 @Bean Capacity capacity(){return new Capacity(8);}
 @RestController
 public static class Board {
   final Capacity config;
   Board(Capacity config){this.config=config;}
   @GetMapping("/seats") public Receipt seats(@RequestParam(name="aboard",defaultValue="0") int aboard){
     return new Receipt(config.seats()-aboard,aboard>=0 && aboard<=config.seats());
   }
   @PostMapping("/book") public ResponseEntity<Receipt> book(@RequestBody Party party){
     if(party.count()<=0)return ResponseEntity.badRequest().build();
     if(party.count()>config.seats())throw new IllegalStateException();
     return ResponseEntity.status(201).body(seats(party.count()));
   }
   @ExceptionHandler(IllegalStateException.class)
   @ResponseStatus(HttpStatus.CONFLICT) public void full(){}
 }
 static final ObjectMapper mapper=new ObjectMapper();
 static final org.springframework.context.ConfigurableApplicationContext app=
    new SpringApplicationBuilder(Main.class).web(WebApplicationType.NONE).bannerMode(Banner.Mode.OFF)
     .properties("logging.level.root=OFF").run();`
function spring(j,i){
 const [n,cap]=inputs[i]
 const setup=`int n=${n};
Capacity capacity=new Capacity(${cap});
Board board=new Board(capacity);
var mvc=MockMvcBuilders.standaloneSetup(board).build();`
 const lab=(idea,more,v,...parts)=>({idea,setup:setup+"\n"+more,values:{n,"capacity.seats()":cap,...v},parts})
 const get='var response=mvc.perform(get("/seats").param("aboard",String.valueOf(n))).andReturn().getResponse();'
 const body='Receipt body=mapper.readValue(response.getContentAsString(),Receipt.class);'
 const post='var response=mvc.perform(post("/book").contentType(MediaType.APPLICATION_JSON).content(mapper.writeValueAsBytes(new Party(n)))).andReturn().getResponse();'
 const status=n<=0?400:n>cap?409:201,ok=status===201
 const read={"body.free()":cap-n,"body.fits()":n<=cap},http="response.getStatus()"
 if(j===0)return lab("Boot starts an application context with an explicit Capacity bean of eight. This stripped-down setup disables the server. The injected test fixture can use a different capacity.",
 "Capacity bean=app.getBean(Capacity.class);",
 {"app.isActive()":true,"bean.seats()":8,"bean == app.getBean(Capacity.class)":true},
 ["Whether the context is active","app.isActive()"],["Capacity in the bean","bean.seats()"],["Whether the singleton lookup reuses the instance","bean == app.getBean(Capacity.class)"],["Difference between bean and test capacity","bean.seats() - capacity.seats()"])
 if(j===1||j===4)return lab(j===1?"Calling a controller directly tests its calculation without request binding. GET computes a signed difference and reports whether the count is within capacity.":"The response is an immutable record. Serializing and decoding creates another instance. Compare by value rather than reference.",
 "Receipt body=board.seats(n);"+(j===4?"\nReceipt copy=mapper.readValue(mapper.writeValueAsBytes(body),Receipt.class);":""),
 j===1?read:{...read,"copy.equals(body)":true,"copy == body":false,"copy.free()":cap-n},
 ...(j===1?[["Signed free places","body.free()"],["Whether all passengers fit","body.fits()"],["Whether the boat is exactly full","body.free() == 0"],["Recover the capacity from count and result","n + body.free()"]]:
 [["Whether decoded fields match","copy.equals(body)"],["Whether both references are identical","copy == body"],["Free places in the decoded copy","copy.free()"],["Change across serialization","copy.free() - body.free()"]]))
 if(j===2)return lab("A method and a URL both participate in routing. Compare a mapped read, an unknown path and a write sent to a read-only path.",
 get+'\nint absent=mvc.perform(get("/unknown")).andReturn().getResponse().getStatus();\nint wrong=mvc.perform(post("/seats")).andReturn().getResponse().getStatus();',
 {[http]:200,absent:404,wrong:405},["Read status",http],["Unknown path status","absent"],["Wrong method status","wrong"],["Whether the two routing errors differ","absent != wrong"])
 if(j===3)return lab("Bind the named aboard parameter. A missing value uses the declared zero default. An invalid integer is rejected before the controller method runs.",
 get+"\n"+body+`
int bad=mvc.perform(get("/seats").param("aboard","x")).andReturn().getResponse().getStatus();
Receipt empty=mapper.readValue(mvc.perform(get("/seats")).andReturn().getResponse().getContentAsString(),Receipt.class);`,
 {...read,bad:400,"empty.free()":cap},
 ["Places with no parameter","empty.free()"],["Places with the supplied parameter","body.free()"],["Inferred bound count","empty.free() - body.free()"],["Status for nonnumeric text","bad"])
 if(j===5)return lab("Constructor injection makes it possible to substitute a different capacity without editing the controller. Compare the same request at two terminals.",
 "Receipt body=board.seats(n);\nReceipt other=new Board(new Capacity(capacity.seats()+2)).seats(n);",
 {...read,"other.free()":cap+2-n,"other.fits()":n<=cap+2},
 ["Original free count","body.free()"],["Expanded free count","other.free()"],["Additional places","other.free() - body.free()"],["Whether the expanded trip fits","other.fits()"])
 if(j===6)return lab("Posting a JSON record binds its count. The controller rejects nonpositive groups with 400 and handles excess demand separately. Successful creation returns 201.",
 post,{[http]:status,"response.getContentAsByteArray().length == 0":!ok},
 ["HTTP status",http],["Whether the booking was created",http+" == 201"],["Whether input validation rejected the count",http+" == 400"],["Whether the body is empty","response.getContentAsByteArray().length == 0"])
 if(j===7)return lab("An exception handler converts an over-capacity domain failure into HTTP 409. A mapped response still records the original exception in MockMvc.",
 'var call=mvc.perform(post("/book").contentType(MediaType.APPLICATION_JSON).content(mapper.writeValueAsBytes(new Party(n)))).andReturn();\nvar response=call.getResponse();',
 {[http]:status,"call.getResolvedException() != null":status===409},
 ["Response status",http],["Whether an exception was handled","call.getResolvedException() != null"],["Whether the response indicates conflict",http+" == 409"],["Whether any client error occurred",http+" >= 400"])
 if(j===8)return lab("Use MockMvc to exercise real binding and JSON conversion in the exported project. Check both content type and response data so a status alone cannot mask a wrong result.",
 get+"\n"+body,{[http]:200,...read,'response.getContentType().startsWith("application/json")':true},
 ["Status",http],["Whether this is JSON",'response.getContentType().startsWith("application/json")'],["Decoded available count","body.free()"],["Decoded fit decision","body.fits()"])
 return lab("Compose the listing and booking contracts. A zero occupancy is valid when reading the list but a booking must request a positive group.",
 post+"\nReceipt listing=board.seats(n);\nint remaining=response.getStatus()==201?listing.free():capacity.seats();",
 {[http]:status,"listing.fits()":n<=cap,remaining:ok?cap-n:cap},
 ["Whether the count is valid for a listing","listing.fits()"],["Booking status",http],["Seats available after the decision","remaining"],["Number successfully booked","capacity.seats() - remaining"])
}
export const services={
 studio31:{lang:"C#",ext:"cs",build:ef,imports:efImports,heading:"Build on your computer · Entity Framework Core and SQLite. The game models a fresh database per example with one saved trip. Downloads run the real EF context."},
 studio32:{lang:"Java",ext:"java",build:spring,imports:springImports,heading:"Build on your computer · Spring Boot. The game models GET /seats (signed free count and fit) and POST /book (400 for nonpositive, 409 for over capacity, 201 otherwise). The exported controller runs with MockMvc."},
 studio35:{lang:"Java",ext:"java",build:hibernate,imports:hibernateImports,heading:"Build on your computer · Hibernate. The game models a session and a fresh store. The exported factory uses H2. count(session) counts tickets."}
}
